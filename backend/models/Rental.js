import mongoose from "mongoose";

const rentalSchema = new mongoose.Schema({
	bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
	renterId: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "User",
		required: true,
	},
	ownerId: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "User",
		required: true,
	},
	startDate: { type: Date, required: true },
	endDate: { type: Date, required: true },
	totalPrice: { type: Number, required: true },
	status: {
		type: String,
		enum: [
			"requested",
			"accepted",
			"rejected",
			"ongoing",
			"completed",
			"cancelled",
		],
		default: "requested",
	},
	createdAt: { type: Date, default: Date.now },
	returnedAt: Date,
	notes: String,
});

export default mongoose.model("Rental", rentalSchema);
