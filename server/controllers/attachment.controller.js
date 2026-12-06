


const fs = require("fs/promises");
const Task = require("../models/task.model");
const Attachment = require("../models/attachment.model");

// UPLOAD ATTACHMENT
const upload_attachment = async (req, res) => {
    try {
        const { taskId } = req.params;

        if (!req.file) {
            return res.status(400).json({
                message: "Please select a file"
            });
        }

        const task = await Task.findOne({
            _id: taskId,
            created_by: req.user.id
        });

        if (!task) {
            await fs.unlink(req.file.path).catch(() => {});

            return res.status(404).json({
                message: "Task not found"
            });
        }

        const attachment = await Attachment.create({
            filename: req.file.filename,
            original_name: req.file.originalname,
            file_path: req.file.path,
            mimetype: req.file.mimetype,
            size: req.file.size,
            task: task._id,
            uploaded_by: req.user.id
        });

        return res.status(201).json({
            message: "File uploaded successfully",
            attachment
        });

    } catch (error) {
        if (req.file) {
            await fs.unlink(req.file.path).catch(() => {});
        }

        return res.status(500).json({
            message: "File upload failed",
            error: error.message
        });
    }
};

// GET ALL ATTACHMENTS
const get_attachments = async (req, res) => {
    try {
        const attachments = await Attachment.find({
            uploaded_by: req.user.id
        })
            .populate("task", "title")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Attachments fetched successfully",
            attachments
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch attachments",
            error: error.message
        });
    }
};

// DELETE ATTACHMENT
const delete_attachment = async (req, res) => {
    try {
        const attachment = await Attachment.findOne({
            _id: req.params.attachmentId,
            uploaded_by: req.user.id
        });

        if (!attachment) {
            return res.status(404).json({
                message: "Attachment not found"
            });
        }

        await fs.unlink(attachment.file_path).catch(() => {});

        await Attachment.findByIdAndDelete(attachment._id);

        return res.status(200).json({
            message: "Attachment deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Attachment deletion failed",
            error: error.message
        });
    }
};

module.exports = {
    upload_attachment,
    get_attachments,
    delete_attachment
};
