import dotenv from "dotenv"
import { fileURLToPath } from "node:url"
import { ChatGroq } from "@langchain/groq"
import { ChatGoogleGenerativeAI } from "@langchain/google-genai"

dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)) })

const groq = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0,
    maxTokens: undefined,
    maxRetries: 2,
    // other params...
})

const gemini = new ChatGoogleGenerativeAI({
      model:"gemini-2.5-flash"
})

export const getModel = async(agent : string)=>{
    switch (agent) {
        case "chat":
            return groq;
        case "search":
            return groq;
        case "coding":
            return gemini;
        default:
            return groq;            
    }
}