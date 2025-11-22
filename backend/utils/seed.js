// small helper to seed categories or an admin user
import Category from "../models/Category.js";
import User from "../models/User.js";
import bcrypt from "bcrypt";

export const seed = async () => {
	const catCount = await Category.countDocuments();
	if (!catCount) {
		await Category.create([
			{ name: "Fiction" },
			{ name: "Non-Fiction" },
			{ name: "Sci-Fi" },
		]);
	}

	const admin = await User.findOne({ email: "admin@example.com" });
	if (!admin) {
		const hash = await bcrypt.hash(
			"Admin@123",
			Number(process.env.BCRYPT_SALT || 10)
		);
		await User.create({
			name: "Admin",
			email: "admin@example.com",
			password: hash,
			role: "admin",
		});
	}
};
