
const express = require("express");
const router = express.Router();

const {
    upload_attachment,
    get_attachments,
    delete_attachment
} = require("../controllers/attachment.controller");

const auth_middleware = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

router.use(auth_middleware);

// GET all attachments
router.get("/", get_attachments);

// UPLOAD attachment
router.post("/:taskId/upload", upload.single("file"), upload_attachment);

// DELETE attachment
router.delete("/:taskId/:attachmentId", delete_attachment);

module.exports = router;
