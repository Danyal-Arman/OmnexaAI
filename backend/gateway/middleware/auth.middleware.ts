import type { RequestHandler } from "express"
import { redis } from "../../shared/redis/redis.js"

declare global {
  namespace Express {
    interface Request {
      user?: Record<string, unknown>
    }
  }
}

const isAuthenticated: RequestHandler = async (req, res, next) => {
  try {
    const sessionId = req.cookies?.session

    if (!sessionId) {
      return res.status(401).json({ message: "unauthorized" })
    }

    const session = await redis.get(`session:${sessionId}`)

    if (!session) {
      return res.status(401).json({ message: "session expired" })
    }

    const user = JSON.parse(session)
    req.user = user;
    next()
  } catch (error: unknown) {
    console.error("Authentication middleware error", error)
    return res.status(500).json({ message: "authentication error" })
  }
}

export default isAuthenticated
