
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        const unique_name =
            Date.now() + "-" + file.originalname;

        cb(null, unique_name);
    }
});

const file_filter = (req, file, cb) => {
    const allowed_types = ["image/png", "image/jpeg"];

    if (allowed_types.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only PNG and JPG files are allowed"));
    }
};

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: file_filter
});

module.exports = upload;
