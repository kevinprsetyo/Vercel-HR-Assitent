import { ChatOpenAI } from "@langchain/openai";

const DEFAULT_OLLAMA_BASE_URL = "https://ollama.com/v1";
const DEFAULT_OLLAMA_MODEL = "gpt-oss:120b";

function getChatModel() {
  const apiKey = process.env.OLLAMA_API_KEY;

  if (!apiKey) {
    throw new Error("Missing OLLAMA_API_KEY environment variable.");
  }

  return new ChatOpenAI({
    apiKey,
    model: process.env.OLLAMA_MODEL?.trim() || DEFAULT_OLLAMA_MODEL,
    configuration: {
      baseURL: process.env.OLLAMA_BASE_URL?.trim() || DEFAULT_OLLAMA_BASE_URL,
    },
    temperature: 0.4,
  });
}

export async function askOllama(prompt: string) {
  const response = await getChatModel().invoke(prompt);

  return typeof response.content === "string"
    ? response.content.trim()
    : response.content
        .map((item) => ("text" in item ? item.text : ""))
        .join("\n")
        .trim();
}
