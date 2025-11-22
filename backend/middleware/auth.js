import { verifyToken } from "../utils/token.js";

export const auth = (roles = []) => {
	// roles can be a single role string or array
	if (typeof roles === "string") roles = [roles];

	return (req, res, next) => {
		try {
			const header = req.headers.authorization;
			if (!header || !header.startsWith("Bearer "))
				return res.status(401).json({ message: "Missing token" });

			const token = header.split(" ")[1];
			const decoded = verifyToken(token);
			req.user = decoded; // contains id, role etc.

			if (roles.length && !roles.includes(decoded.role)) {
				return res.status(403).json({ message: "Forbidden" });
			}
			next();
		} catch (err) {
			console.error(err);
			return res.status(401).json({ message: "Invalid token" });
		}
	};
};
