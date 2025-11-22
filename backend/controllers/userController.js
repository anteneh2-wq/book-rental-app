import User from "../models/User.js";
import bcrypt from "bcrypt";

export const getProfile = async (req, res, next) => {
	try {
		const user = await User.findById(req.user.id).select("-password");
		res.json(user);
	} catch (err) {
		next(err);
	}
};

export const updateProfile = async (req, res, next) => {
	try {
		const updates = req.body;
		if (updates.password) {
			updates.password = await bcrypt.hash(
				updates.password,
				Number(process.env.BCRYPT_SALT || 10)
			);
		}
		const user = await User.findByIdAndUpdate(req.user.id, updates, {
			new: true,
		}).select("-password");
		res.json(user);
	} catch (err) {
		next(err);
	}
};

export const listUsers = async (req, res, next) => {
	try {
		const users = await User.find().select("-password");
		res.json(users);
	} catch (err) {
		next(err);
	}
};
