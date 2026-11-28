import express, { type Express, type Request, type Response } from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.ts"
import chatRoutes from "./routes/chat.routes.ts" 


dotenv.config();
 
const port = process.env.PORT ? Number(process.env.PORT) : undefined

const app: Express = express()

app.use(express.json())
app.use("/", chatRoutes)


app.get("/", (_req: Request, res: Response) => {
    res.json({ message: "hello from Chat" })
})  

app.listen(port, () => {
  console.log(`Chat started at ${port}`)
  void connectDB().catch((error: unknown) => {
    console.error("Database connection failed", error)
  })
})