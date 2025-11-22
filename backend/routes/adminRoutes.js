import express from "express";
import {
	getDashboard,
	banUser,
	unbanUser,
	removeBook,
} from "../controllers/adminController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();
router.get("/dashboard", auth("admin"), getDashboard);
router.put("/user/:id/ban", auth("admin"), banUser);
router.put("/user/:id/unban", auth("admin"), unbanUser);
router.delete("/book/:id", auth("admin"), removeBook);

export default router;
