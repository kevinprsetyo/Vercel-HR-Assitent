import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { Document } from "@langchain/core/documents";
import { HuggingFaceTransformersEmbeddings } from "@langchain/community/embeddings/hf_transformers";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

interface StoredVectorRecord {
  id: string;
  content: string;
  embedding: number[];
  metadata: {
    sessionId: string;
    index: number;
  };
}

const PERSIST_DIRECTORY = path.join(process.cwd(), "chroma_db");

const embeddings = new HuggingFaceTransformersEmbeddings({
  modelName: process.env.EMBEDDING_MODEL || "Xenova/all-MiniLM-L6-v2",
});

function getSessionFilePath(sessionId: string) {
  return path.join(PERSIST_DIRECTORY, `${sessionId}.json`);
}

async function ensurePersistDirectory() {
  await mkdir(PERSIST_DIRECTORY, { recursive: true });
}

async function writeSessionRecords(sessionId: string, records: StoredVectorRecord[]) {
  await ensurePersistDirectory();
  await writeFile(getSessionFilePath(sessionId), JSON.stringify(records, null, 2), "utf-8");
}

async function readSessionRecords(sessionId: string) {
  try {
    const raw = await readFile(getSessionFilePath(sessionId), "utf-8");
    return JSON.parse(raw) as StoredVectorRecord[];
  } catch {
    return [];
  }
}

function cosineSimilarity(left: number[], right: number[]) {
  let dot = 0;
  let leftNorm = 0;
  let rightNorm = 0;

  for (let index = 0; index < left.length; index += 1) {
    dot += left[index] * right[index];
    leftNorm += left[index] * left[index];
    rightNorm += right[index] * right[index];
  }

  if (!leftNorm || !rightNorm) {
    return 0;
  }

  return dot / (Math.sqrt(leftNorm) * Math.sqrt(rightNorm));
}

export async function ingestCvText(sessionId: string, text: string) {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 700,
    chunkOverlap: 120,
  });

  const chunkTexts = await splitter.splitText(text);
  const documents = chunkTexts.map(
    (content, index) =>
      new Document({
        pageContent: content,
        metadata: {
          sessionId,
          index,
        },
      }),
  );

  const vectors = await embeddings.embedDocuments(documents.map((doc) => doc.pageContent));
  const records = documents.map((document, index) => ({
    id: `${sessionId}-${index}`,
    content: document.pageContent,
    embedding: vectors[index],
    metadata: {
      sessionId,
      index,
    },
  }));

  await writeSessionRecords(sessionId, records);
  return records.length;
}

export async function retrieveCvContext(sessionId: string, query: string, maxResults = 4) {
  const records = await readSessionRecords(sessionId);

  if (!records.length) {
    return "";
  }

  const [queryVector] = await embeddings.embedDocuments([query]);
  const topMatches = records
    .map((record) => ({
      record,
      score: cosineSimilarity(queryVector, record.embedding),
    }))
    .sort((left, right) => right.score - left.score)
    .slice(0, maxResults);

  return topMatches.map(({ record }) => record.content).join("\n\n");
}
