import Rental from "../models/Rental.js";
import Book from "../models/Book.js";

export const requestRental = async (req, res, next) => {
	try {
		const { bookId, startDate, endDate } = req.validated || req.body;
		const book = await Book.findById(bookId);
		if (!book) return res.status(404).json({ message: "Book not found" });
		if (!book.isAvailable)
			return res.status(400).json({ message: "Book not available" });

		// compute days and price
		const sd = new Date(startDate),
			ed = new Date(endDate);
		if (ed <= sd) return res.status(400).json({ message: "Invalid dates" });

		const days = Math.ceil((ed - sd) / (1000 * 60 * 60 * 24));
		const totalPrice = days * book.pricePerDay;

		const rental = await Rental.create({
			bookId,
			renterId: req.user.id,
			ownerId: book.ownerId,
			startDate: sd,
			endDate: ed,
			totalPrice,
			status: "requested",
		});

		res.status(201).json(rental);
	} catch (err) {
		next(err);
	}
};

export const getRentalsForUser = async (req, res, next) => {
	try {
		const userId = req.user.id;
		// show rentals where user is renter OR owner
		const rentals = await Rental.find({
			$or: [{ renterId: userId }, { ownerId: userId }],
		})
			.populate("bookId")
			.populate("renterId", "name")
			.populate("ownerId", "name");
		res.json(rentals);
	} catch (err) {
		next(err);
	}
};

export const updateRentalStatus = async (req, res, next) => {
	try {
		const { id } = req.params;
		const { status } = req.body; // accepted, rejected, ongoing, completed, cancelled
		const rental = await Rental.findById(id);
		if (!rental) return res.status(404).json({ message: "Rental not found" });

		// only owner or admin or renter can change depending on transition (basic rule: owner approves/rejects)
		if (status === "accepted" || status === "rejected") {
			if (String(rental.ownerId) !== req.user.id && req.user.role !== "admin")
				return res.status(403).json({ message: "Forbidden" });
		} else {
			// renter can cancel before accepted, owner/admin mark completed etc.
		}

		rental.status = status;
		if (status === "ongoing") {
			// mark book unavailable
			await Book.findByIdAndUpdate(rental.bookId, { isAvailable: false });
		}
		if (status === "completed") {
			rental.returnedAt = new Date();
			await Book.findByIdAndUpdate(rental.bookId, { isAvailable: true });
		}

		await rental.save();
		res.json(rental);
	} catch (err) {
		next(err);
	}
};
