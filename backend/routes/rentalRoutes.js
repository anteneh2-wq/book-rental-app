import express from "express";
import {
	requestRental,
	getRentalsForUser,
	updateRentalStatus,
} from "../controllers/rentalController.js";
import { auth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { rentalRequestSchema } from "../utils/validators.js";

const router = express.Router();
router.post("/", auth("user"), validate(rentalRequestSchema), requestRental);
router.get("/", auth(), getRentalsForUser);
router.put("/:id/status", auth(), updateRentalStatus);

export default router;
