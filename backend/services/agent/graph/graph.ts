import { END, START, StateGraph } from "@langchain/langgraph";
import { agentState } from "./state.ts"
import { router } from "./router.ts";
import { chatAgent } from "../agents/chat.agent.ts";
import { searchAgent } from "../agents/search.agent.ts";
import { codingAgent } from "../agents/coding.agent.ts";
import { pdfAgent } from "../agents/pdf.agent.ts";
import { pptAgent } from "../agents/ppt.agent.ts";
import { imageGenAgent } from "../agents/imageGen.agent.ts";

const workflow = new StateGraph(agentState)

workflow.addNode("router", router)
workflow.addNode("chat", chatAgent)
workflow.addNode("search", searchAgent)
workflow.addNode("coding", codingAgent)
workflow.addNode("pdf", pdfAgent)
workflow.addNode("ppt", pptAgent)
workflow.addNode("imageGen", imageGenAgent)

workflow.addEdge(START, "router")

workflow.addConditionalEdges("router" as any, (state) => {
    switch (state.agent) {
        case "chat":
            return "chat";
        case "search":
            return "search";
        case "coding":
            return "coding";
        case "pdf":
            return "pdf";
        case "ppt":
            return "ppt";
        case "imageGen":
            return "imageGen";
        default:
            return "chat";
    }
});

workflow.addEdge("search", "chat"),
workflow.addEdge("chat", END)
workflow.addEdge("coding", END)
workflow.addEdge("pdf", END)
workflow.addEdge("ppt", END)
workflow.addEdge("imageGen", END)



export const graph = workflow.compile();

