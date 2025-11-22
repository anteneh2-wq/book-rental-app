import bcrypt from "bcrypt";
import User from "../models/User.js";
import { signToken } from "../utils/token.js";

export const register = async (req, res, next) => {
	try {
		const { name, email, password, role } = req.validated || req.body;

		const exists = await User.findOne({ email });
		if (exists)
			return res.status(400).json({ message: "Email already in use" });

		const saltRounds = Number(process.env.BCRYPT_SALT || 10);
		const hash = await bcrypt.hash(password, saltRounds);
		const user = await User.create({
			name,
			email,
			password: hash,
			role: role || "user",
		});

		const token = signToken({ id: user._id, role: user.role });
		res.status(201).json({
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
			},
			token,
		});
	} catch (err) {
		next(err);
	}
};

export const login = async (req, res, next) => {
	try {
		const { email, password } = req.validated || req.body;
		const user = await User.findOne({ email });
		if (!user) return res.status(400).json({ message: "Invalid credentials" });

		const match = await bcrypt.compare(password, user.password);
		if (!match) return res.status(400).json({ message: "Invalid credentials" });

		if (user.isBanned)
			return res.status(403).json({ message: "User is banned" });

		const token = signToken({
			id: user._id,
			role: user.role,
			email: user.email,
		});
		res.json({
			token,
			user: { id: user._id, name: user.name, role: user.role },
		});
	} catch (err) {
		next(err);
	}
};
