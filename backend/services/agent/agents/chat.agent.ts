import { AIMessage, HumanMessage, SystemMessage, type BaseMessage } from "@langchain/core/messages";
import { getModel } from "../config/llmModels";
import { getMemory } from "../config/memory";

export const chatAgent = async <T extends { conversationId: string; prompt: string }>(state: T) => {
    const llm = await getModel("chat");
    const systemPrompt = `You are CortexAI, an intelligent AI assistant.

Rules:
- For simple questions, greetings, and short queries, respond naturally in plain text.
- For technical, educational, coding, or detailed topics, use clean Markdown.

Formatting:
- Use # for titles and ## for sections.
- Leave a blank line after headings.
- Use bullet points for lists.
- Use numbered lists for steps.
- Use fenced code blocks with language tags for code.
- Keep paragraphs short and readable.
- Never write headings and content on the same line.
- Never generate large walls of text.`;

    const history = await getMemory(state.conversationId);
    const messages: BaseMessage[] = [new SystemMessage(systemPrompt)];

    history.forEach((message: { role: string; content: string }) => {
        if (message.role === "user") {
            messages.push(new HumanMessage(message.content));
        } else if (message.role === "assistant") {
            messages.push(new AIMessage(message.content));
        }
    });

    messages.push(new HumanMessage(state.prompt));

    const response = await llm.invoke(messages);

    return {
        ...state,
        aiResponse: response.content
    };
};