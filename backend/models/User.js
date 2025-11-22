import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
	{
		name: { type: String, required: true, trim: true, maxlength: 100 },
		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
		},
		password: { type: String, required: true },
		role: { type: String, enum: ["user", "owner", "admin"], default: "user" },
		phone: { type: String },
		address: { type: String },
		createdAt: { type: Date, default: Date.now },
		isBanned: { type: Boolean, default: false },
	},
	{ toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

// Virtual: books owned
userSchema.virtual("books", {
	ref: "Book",
	localField: "_id",
	foreignField: "ownerId",
});

export default mongoose.model("User", userSchema);
