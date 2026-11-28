import mongoose from "mongoose"

const connectDB = async (): Promise<void> => {
  const mongoUri = process.env.MONGO_URI
  if (!mongoUri) {
    throw new Error("MONGO_URI must be configured")
  }

  await mongoose.connect(mongoUri)
  console.log("Database connected")
}

export default connectDB
