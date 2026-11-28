import cors from "cors"
import cookieParser from "cookie-parser"
import dotenv from "dotenv"
import express from "express"
import { proxyWithHeader } from "./utils/proxyWithHeader.js"
import isAuthenticated from "./middleware/auth.middleware.js"
import morgan from "morgan"
dotenv.config()

const port = process.env.PORT ? Number(process.env.PORT) : undefined
const authServiceUrl = process.env.AUTH_SERVICE
const chatServiceUrl = process.env.CHAT_SERVICE 
const agentServiceUrl = process.env.AGENT_SERVICE 

if (!authServiceUrl || !chatServiceUrl || !agentServiceUrl) {
  throw new Error("AUTH_SERVICE and CHAT_SERVICE must be configured")
}
 
const app = express()
  
app.use(
  cors({
    origin: process.env.Frontend_URL,
    credentials: true,
  }), 
)
app.use(morgan("dev"))
app.use(cookieParser())

// app.use("/api/auth/login", proxyWithHeader(authServiceUrl))

const publicAuthPaths = ["/login", "/register"]

app.use(
  "/api/auth",
  (req, res, next) => (publicAuthPaths.includes(req.path) ? next() : isAuthenticated(req, res, next)),
  proxyWithHeader(authServiceUrl),
)
app.use("/api/chat", isAuthenticated, proxyWithHeader(chatServiceUrl))
app.use("/api/agent", isAuthenticated, proxyWithHeader(agentServiceUrl))

app.get("/", (req, res) => {
  res.json({ message: "hello from Gateway" })
})

app.listen(port, () => {
  console.log(`gateway started at ${port}`)
})
  