import express from "express";
import {
	createBook,
	getBooks,
	getBookById,
	updateBook,
	deleteBook,
	getPendingBooks,
	approveBook,
} from "../controllers/bookController.js";
import { auth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { validate } from "../middleware/validate.js";
import { bookCreateSchema } from "../utils/validators.js";

const router = express.Router();

router.get("/", getBooks);
router.get("/:id", getBookById);

// Owners create books (images optional)
router.post(
	"/",
	auth("owner"),
	upload.array("images", 5),
	validate(bookCreateSchema),
	createBook
);

// Owner update/delete
router.put(
	"/:id",
	auth(["owner", "admin"]),
	upload.array("images", 5),
	updateBook
);
router.delete("/:id", auth(["owner", "admin"]), deleteBook);

// Admin routes for approving
router.get("/pending/all", auth("admin"), getPendingBooks);
router.put("/approve/:id", auth("admin"), approveBook);

export default router;
