import { Document } from "@langchain/core/documents";
import { HuggingFaceTransformersEmbeddings } from "@langchain/community/embeddings/huggingface_transformers";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";

const embeddings = new HuggingFaceTransformersEmbeddings({
  model: process.env.EMBEDDING_MODEL || "Xenova/all-MiniLM-L6-v2",
});

// Global cache for serverless environments (retained while function is "warm")
const memoryStores = new Map<string, MemoryVectorStore>();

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

  const vectorStore = await MemoryVectorStore.fromDocuments(documents, embeddings);
  memoryStores.set(sessionId, vectorStore);
  
  return documents.length;
}

export async function retrieveCvContext(
  sessionId: string,
  query: string,
  maxResults = 4,
  cvContextFallback?: string,
) {
  // If the serverless instance went cold, rebuild the vector store dynamically
  if (!memoryStores.has(sessionId)) {
    if (!cvContextFallback) {
      console.warn(`[rag] MemoryVectorStore missing for ${sessionId} and no fallback provided.`);
      return "";
    }
    await ingestCvText(sessionId, cvContextFallback);
  }

  const store = memoryStores.get(sessionId);
  if (!store) {
    return "";
  }

  const results = (await store.similaritySearch(query, maxResults)) as Document[];
  return results.map((doc) => doc.pageContent).join("\n\n");
}

export function clearMemoryVectorStore(sessionId: string) {
  memoryStores.delete(sessionId);
}
