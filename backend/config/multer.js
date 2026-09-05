const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, path.join(__dirname, "..", "uploads"));

    },

    filename: (req, file, cb) => {

        cb(
            null,
            Date.now() + path.extname(file.originalname)
        );

    }

});

module.exports = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = new Set([
            "image/jpeg",
            "image/png",
            "image/webp"
        ]);

        if (!allowedTypes.has(file.mimetype)) {
            return cb(new Error("Only JPG, PNG, and WebP images are allowed."));
        }

        return cb(null, true);
    }
});
