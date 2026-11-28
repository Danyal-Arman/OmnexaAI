import mongoose from "mongoose"

export interface Conversation {
  userId: string
  title?: string
}

const conversationSchema = new mongoose.Schema<Conversation>(
  {
    userId: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
)

const Conversation = mongoose.model<Conversation>(
  "Conversation",
  conversationSchema,
)

export default Conversation
