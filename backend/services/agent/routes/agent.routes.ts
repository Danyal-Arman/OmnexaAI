import express from "express"
import { agent, createTitle } from "../controllers/agent.controllers.ts"

const router = express.Router()

router.post("/process", agent)
router.post("/create-title", createTitle)

export default router
