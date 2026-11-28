import express from "express";
import {
  createConversation,
  geConversations,
  getMessages,
  saveMessage,
  updateConversation,
} from "../controllers/chat.controller.ts";

const router = express.Router();

router.post("/conversation", createConversation);
router.post("/conversation/:conversationId", updateConversation);
router.get("/conversation", geConversations);
router.post("/messages", saveMessage);
router.get("/messages/:conversationId", getMessages);

export default router;
