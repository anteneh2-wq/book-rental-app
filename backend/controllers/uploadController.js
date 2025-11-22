export const uploadImages = async (req, res, next) => {
	try {
		// req.files processed by multer
		if (!req.files || !req.files.length)
			return res.status(400).json({ message: "No files" });
		const paths = req.files.map((f) => f.path);
		res.json({ paths });
	} catch (err) {
		next(err);
	}
};
