import type { Request, Response } from "express"
import axios from "axios"
import { graph } from "../graph/graph.ts"
import { addMessages } from "../config/memory.ts"
import { generateTitle } from "../utils/generateTitle.ts"

export const agent = async (req: Request, res: Response) => {
    try {
        const { prompt, conversationId } = req.body
        const result = await graph.invoke({
            prompt,
            conversationId
        })

        const response = result?.aiResponse
        await addMessages(conversationId, "user", prompt)
        await axios.post(`${process.env.CHAT_SERVICE}/messages`, {
            conversationId,
            role: "user",
            content: prompt
        })

        await addMessages(conversationId, "assistant", response)
        
         await axios.post(`${process.env.CHAT_SERVICE}/messages`, {
            conversationId,
            role: "assistant",
            content: response
        })
        return res.status(200).json(response)
    } catch (error) {
        return res.status(500).json({ message: `agent error ${error}` })
    }
}

export const createTitle = async (req: Request, res: Response) => {
  try {
    const { message } = req.body;
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "message required" });
    }

    const title = await generateTitle(message);
    return res.json({ title });
  } catch (error) {
    console.error("Title creation failed", error);
    return res.status(500).json({ error: "Unable to create conversation title" });
  }
};