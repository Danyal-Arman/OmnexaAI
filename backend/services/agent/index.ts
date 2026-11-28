import express, { type Express, type Request, type Response } from "express"
import connectDB from "./config/db.js"
import agentRoutes from "./routes/agent.routes.ts"

const port = process.env.PORT ? Number(process.env.PORT) : undefined

const app: Express = express()

app.use(express.json())
app.use("/", agentRoutes)

app.get("/", (_req: Request, res: Response) => {
    res.json({ message: "hello from agent" })
})

app.listen(port, () => {
  console.log(`Agent started at ${port}`)
  void connectDB().catch((error: unknown) => {
    console.error("Database connection failed", error)
  }) 
})