import Book from "../models/Book.js";
import User from "../models/User.js";

export const createBook = async (req, res, next) => {
	try {
		const data = req.body;
		// if images uploaded via multer:
		if (req.files && req.files.length)
			data.images = req.files.map((f) => f.path);
		data.ownerId = req.user.id;
		const book = await Book.create(data);
		res.status(201).json(book);
	} catch (err) {
		next(err);
	}
};

export const getBooks = async (req, res, next) => {
	try {
		const { q, category, owner, page = 1, limit = 10 } = req.query;
		const filter = { isApproved: true, isAvailable: true };

		if (q) filter.$text = { $search: q };
		if (category) filter.category = category;
		if (owner) filter.ownerId = owner;

		const skip = (Number(page) - 1) * Number(limit);
		const books = await Book.find(filter)
			.populate("ownerId", "name email")
			.skip(skip)
			.limit(Number(limit));
		const total = await Book.countDocuments(filter);
		res.json({ data: books, total, page: Number(page), limit: Number(limit) });
	} catch (err) {
		next(err);
	}
};

export const getBookById = async (req, res, next) => {
	try {
		const book = await Book.findById(req.params.id).populate(
			"ownerId",
			"name email"
		);
		if (!book) return res.status(404).json({ message: "Book not found" });
		res.json(book);
	} catch (err) {
		next(err);
	}
};

export const updateBook = async (req, res, next) => {
	try {
		const updates = req.body;
		if (req.files && req.files.length)
			updates.images = req.files.map((f) => f.path);

		// Only owner or admin allowed (auth middleware should enforce role; extra check)
		const book = await Book.findById(req.params.id);
		if (!book) return res.status(404).json({ message: "Book not found" });
		if (String(book.ownerId) !== req.user.id && req.user.role !== "admin")
			return res.status(403).json({ message: "Forbidden" });

		const updated = await Book.findByIdAndUpdate(req.params.id, updates, {
			new: true,
		});
		res.json(updated);
	} catch (err) {
		next(err);
	}
};

export const deleteBook = async (req, res, next) => {
	try {
		const book = await Book.findById(req.params.id);
		if (!book) return res.status(404).json({ message: "Book not found" });
		if (String(book.ownerId) !== req.user.id && req.user.role !== "admin")
			return res.status(403).json({ message: "Forbidden" });

		await book.remove();
		res.json({ message: "Book deleted" });
	} catch (err) {
		next(err);
	}
};

export const getPendingBooks = async (req, res, next) => {
	try {
		const pending = await Book.find({ isApproved: false }).populate(
			"ownerId",
			"name email"
		);
		res.json(pending);
	} catch (err) {
		next(err);
	}
};

export const approveBook = async (req, res, next) => {
	try {
		const book = await Book.findByIdAndUpdate(
			req.params.id,
			{ isApproved: true },
			{ new: true }
		);
		if (!book) return res.status(404).json({ message: "Book not found" });
		res.json(book);
	} catch (err) {
		next(err);
	}
};
