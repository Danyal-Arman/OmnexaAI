import mongoose from "mongoose"

export interface User {
  firebaseUid: string
  name?: string
  email?: string
  avatar?: string
}

const userSchema = new mongoose.Schema<User>(
  {
    firebaseUid: {
      type: String,
      unique: true,
    },
    name: String,
    email: String,
    avatar: String,
  },
  { timestamps: true },
)

const UserModel = mongoose.model<User>("User", userSchema)

export default UserModel
