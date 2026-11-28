import type { Request, Response } from "express";
import Conversation from "../models/conversation.model.ts";
import Message from "../models/message.model.ts";
import axios from "axios"

const ALLOWED_ROLES = ["user", "assistant", "system", "tool"] as const;

export const createConversation = async (req: Request, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const conversation = await Conversation.create({
      userId: userId,
    });
    return res.status(201).json(conversation);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Conversation creation error: ${error}` });
  }  
};

export const updateConversation = async(req: Request, res: Response)=>{
  try {
    const { message} = req.body;
    const { conversationId } = req.params;

    if(!conversationId || typeof message !== "string" || !message.trim()){
      return res.status(400).json({
        success:false,
        message:"conversationId and message required"
      })
    }
    const conversation = await Conversation.findById(conversationId)
    if (!conversation) {
      return res.status(404).json({ success: false, message: "Conversation not found" })
    }

    if (conversation.title && conversation.title !== "New Chat") {
      return res.status(200).json({ success: true, title: conversation.title })
    }

    const { data } = await axios.post(
      `${process.env.AGENT_URI}/create-title`, 
      { message },
      { timeout: 12_000 }
    )
    if (typeof data?.title !== "string" || !data.title.trim()) {
      return res.status(502).json({ success: false, message: "Title service returned an invalid title" })
    }

    conversation.title = data.title.trim()
    await conversation.save()
    return res.status(200).json({ success: true, title: conversation.title })

  } catch (error) {
    console.error("Conversation title update failed", error)
    return res
      .status(502)
      .json({ success: false, message: "Unable to update conversation title" });
  }
}
export const geConversations = async (req: Request, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const conversations = await Conversation.find({
      userId: userId,
    }).sort({updatedAt:-1});

    return res.status(200).json(conversations);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Fetching conversations error: ${error}` });
  }
};
 
export const saveMessage = async (req: Request, res: Response) => {
  try {
    const { conversationId, role, content } = req.body;

    if (!conversationId) return "conversationId is required";
    if (!role) return "role is required";
    else if (!ALLOWED_ROLES.includes(role)) {
      return `role must be one of: ${ALLOWED_ROLES.join(", ")}`;
    }

    if (content === undefined || content === null || content === "") {
      return "content is required";
    }

    const message = await Message.create({
      conversationId,
      content,
      role,
    });

    return res.status(201).json({
      success: true,
      message,
    });
  } catch (error) {
    console.log("saveMessag error: ", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong, Try later",
    });
  }
};
export const getMessages = async (req: Request, res: Response) => {
  try {
    const conversationId = req.params.conversationId ?? req.body?.conversationId;

    if (!conversationId) return "conversationId is required";

    const message = await Message.find({conversationId})
    .sort({createdAt: 1})

    return res.status(201).json({
      success: true,
      message,
    });
  } catch (error) {
    console.log("saveMessag error: ", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong, Try later",
    });
  }
};
