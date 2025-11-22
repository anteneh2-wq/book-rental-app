import express from "express";
import {
	getProfile,
	updateProfile,
	listUsers,
} from "../controllers/userController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();
router.get("/me", auth(), getProfile);
router.put("/me", auth(), updateProfile);

// admin-only
router.get("/", auth("admin"), listUsers);

export default router;
