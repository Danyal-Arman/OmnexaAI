import express from "express";
import { getUser, login, logOut } from "../controllers/user.controller.js";

const router = express.Router();

router.post("/login", login);
router.post("/logout", logOut);
router.get("/me", getUser);

export default router;