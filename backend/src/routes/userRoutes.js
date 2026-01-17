import express from "express";
import { createUser } from "../controllers/userController.js";

const router = express.Router();

// Add a new user
router.post("/add", createUser);

export default router;