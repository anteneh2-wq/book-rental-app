import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
	title: { type: String, required: true, index: true },
	author: { type: String, required: true, index: true },
	description: { type: String },
	pricePerDay: { type: Number, required: true, min: 0 },
	category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
	ownerId: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "User",
		required: true,
	},
	images: [{ type: String }],
	isApproved: { type: Boolean, default: false },
	isAvailable: { type: Boolean, default: true },
	createdAt: { type: Date, default: Date.now },
	location: {
		// optional physical location
		city: String,
		address: String,
	},
});

// text index for search
bookSchema.index({ title: "text", author: "text", description: "text" });

export default mongoose.model("Book", bookSchema);
