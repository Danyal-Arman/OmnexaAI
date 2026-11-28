import { randomUUID } from "node:crypto"
import { Request, Response } from "express";
import mongoose from "mongoose";
import { getAuth } from "firebase-admin/auth";
import { app } from "../config/firebase.js";
import User from "../models/user.model.js";
import { redis } from "../../../shared/redis/redis.js";


export const login = async (req : Request , res: Response) => {
  try {
    const { token } = req.body as { token: string }
    const decodedToken = await getAuth(app).verifyIdToken(token)
    let user = await User.findOne({ firebaseUid: decodedToken.uid })

    if (!user) {
   user = await User.create({
        firebaseUid: decodedToken.uid,
        name: decodedToken.name,
        email: decodedToken.email,
        avatar: decodedToken.picture,
      })
    } 

    const sessionId = randomUUID()
    await redis.set(`session:${sessionId}`, JSON.stringify({
      userId: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar
    }), "EX", 60 * 60 * 24 * 7)

    res.cookie("session", sessionId, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 1000 * 60 * 60 * 24 * 7,
    })
    res.status(200).json({ user, sessionId })
  } catch (error: unknown) {
    console.error("error login", error)
    res.status(500).json(`login error: ${error}`)
  }
}

export const logOut = async(req: Request, res: Response) => {
   try{
      const sessionId = req.cookies?.session
      await redis.del(`session:${sessionId}`)
      res.clearCookie("session")
   }catch(error){
      return res.status(500).json(`Logout error: ${error}`)
   }
}

export const getUser = async(req: Request, res: Response)=>{
try {
  const userId = req.headers["x-user-id"]
  if (!userId || !mongoose.isValidObjectId(userId)) {
    return res.status(401).json({ message: "unauthorized" })
  }

  const user = await User.findById(userId)
  if (!user) {
    return res.status(404).json({ message: "user not found" })
  }

  return res.status(200).json({
    userId: user._id.toString(),
    name: user.name,
    email: user.email,
    avatar: user.avatar,
  });
} catch (error) {
   console.error("Failed to fetch user", error)
   return res.status(500).json({message:"Failed to fetch user"})
}
}