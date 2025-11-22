import User from "../models/User.js";
import Book from "../models/Book.js";
import Rental from "../models/Rental.js";

export const getDashboard = async (req, res, next) => {
	try {
		const totalUsers = await User.countDocuments();
		const totalBooks = await Book.countDocuments();
		const pendingBooks = await Book.countDocuments({ isApproved: false });
		const totalRentals = await Rental.countDocuments();
		res.json({ totalUsers, totalBooks, pendingBooks, totalRentals });
	} catch (err) {
		next(err);
	}
};

export const banUser = async (req, res, next) => {
	try {
		const user = await User.findByIdAndUpdate(
			req.params.id,
			{ isBanned: true },
			{ new: true }
		).select("-password");
		res.json(user);
	} catch (err) {
		next(err);
	}
};

export const unbanUser = async (req, res, next) => {
	try {
		const user = await User.findByIdAndUpdate(
			req.params.id,
			{ isBanned: false },
			{ new: true }
		).select("-password");
		res.json(user);
	} catch (err) {
		next(err);
	}
};

export const removeBook = async (req, res, next) => {
	try {
		await Book.findByIdAndDelete(req.params.id);
		res.json({ message: "Book removed by admin" });
	} catch (err) {
		next(err);
	}
};
