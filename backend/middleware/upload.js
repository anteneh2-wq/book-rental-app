import multer from "multer";
import path from "path";
import fs from "fs";

const uploadsDir = "./uploads";
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

const storage = multer.diskStorage({
	destination: (req, file, cb) => cb(null, uploadsDir),
	filename: (req, file, cb) => {
		const ext = path.extname(file.originalname);
		cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
	},
});

export const upload = multer({
	storage,
	limits: { fileSize: 5 * 1024 * 1024 }, // 5MB per file
	fileFilter: (req, file, cb) => {
		const allowed = /jpeg|jpg|png/;
		const ext = allowed.test(path.extname(file.originalname).toLowerCase());
		const mime = allowed.test(file.mimetype);
		if (ext && mime) cb(null, true);
		else cb(new Error("Only images are allowed"));
	},
});
