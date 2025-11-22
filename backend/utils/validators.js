import Joi from "joi";

export const registerSchema = Joi.object({
	name: Joi.string().min(2).max(100).required(),
	email: Joi.string().email().required(),
	password: Joi.string().min(6).required(),
	role: Joi.string().valid("user", "owner").optional(),
});

export const loginSchema = Joi.object({
	email: Joi.string().email().required(),
	password: Joi.string().required(),
});

export const bookCreateSchema = Joi.object({
	title: Joi.string().required(),
	author: Joi.string().required(),
	description: Joi.string().allow(""),
	pricePerDay: Joi.number().min(0).required(),
	category: Joi.string().optional(),
});

export const rentalRequestSchema = Joi.object({
	bookId: Joi.string().required(),
	startDate: Joi.date().required(),
	endDate: Joi.date().required(),
});
