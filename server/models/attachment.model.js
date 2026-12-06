
const mongoose = require("mongoose");

const attachment_schema = new mongoose.Schema({
    filename: {
        type: String,
        required: true
    },

    original_name: {
        type: String,
        required: true
    },

    file_path: {
        type: String,
        required: true
    },

    mimetype: {
        type: String,
        required: true
    },

    size: {
        type: Number,
        required: true
    },

    task: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Task",
        required: true
    },

    uploaded_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

const Attachment = mongoose.model("Attachment", attachment_schema);

module.exports = Attachment;
