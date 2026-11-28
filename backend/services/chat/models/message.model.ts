import mongoose from "mongoose"

export type MessageRole = "user" | "assistant"

export interface Message {
  conversationId: mongoose.Types.ObjectId
  role: MessageRole
  content: string
}

const messageSchema = new mongoose.Schema<Message>(
  {
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
    },
    role: {
      type: String,
      enum: ["user", "assistant"],
    },
    content: String,
  },
  { timestamps: true },
)

const Message = mongoose.model<Message>("Message", messageSchema)

export default Message
