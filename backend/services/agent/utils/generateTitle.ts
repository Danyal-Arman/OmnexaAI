import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatGroq } from "@langchain/groq";

const titleModel = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0,
    maxTokens: undefined,
    maxRetries: 2,
    // other params...
})

export const generateTitle = async (firstMessage: string) => {
  const prompt = `Generate a short title for a chat conversation.

Rules:
- Maximum 5 words
- No quotes, no punctuation at the end
- Describe the topic, not the question
- Same language as the user message

User message:
${firstMessage}

Title:`;

  const fallbackTitle = firstMessage
    .trim()
    .split(/\s+/)
    .slice(0, 5)
    .join(" ")
    .replace(/[.!?]+$/, "")
    .slice(0, 60);

  try {
    const res = await titleModel.invoke(prompt, {
      signal: AbortSignal.timeout(8_000)
    });
    
    const title = (res?.content ?? "").toString().trim().replace(/^["']|["']$/g, "");

    return title.slice(0, 60) || fallbackTitle || "New Chat";
  } catch (error) {
    console.error("Title generation failed; using a title from the first message", error);
    return fallbackTitle || "New Chat";
  }
};