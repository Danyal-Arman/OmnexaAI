import express, { type Express, type Request, type Response } from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import authRoute from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"

dotenv.config();

const port = process.env.PORT ? Number(process.env.PORT) : undefined

const app: Express = express()

app.use(express.json())
app.use(cookieParser())

app.use("/", authRoute)

app.get("/", (_req: Request, res: Response) => {
    res.json({ message: "hello from auth" })
})

app.listen(port, () => {
  console.log(`Auth started at ${port}`)
  void connectDB().catch((error: unknown) => {
    console.error("Database connection failed", error)
  })
})