import { Annotation } from "@langchain/langgraph"

export const agentState = Annotation.Root({
    prompt:Annotation<string>(),
    agent:Annotation<
    "chat" | "search" | "coding" | "pdf" | "ppt" | "imageGen"
    >(),
    aiResponse:Annotation<string>(),
    conversationId:Annotation<string>()
})