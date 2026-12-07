const Task = require("../models/Task");
const fs = require("fs");
const path = require("path");

// UPLOAD ATTACHMENT
const uploadAttachment = async (req, res) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!task) {
            if (req.file && fs.existsSync(req.file.path)) {
                fs.unlinkSync(req.file.path);
            }

            return res.status(404).json({
                message: "Task not found"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please select an image"
            });
        }

        const attachment = {
            originalName: req.file.originalname,
            filename: req.file.filename,
            path: `uploads/${req.file.filename}`,
            mimetype: req.file.mimetype,
            size: req.file.size
        };

        task.attachments.push(attachment);

        await task.save();

        res.status(201).json({
            message: "Attachment uploaded successfully",
            attachment
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to upload attachment",
            error: error.message
        });
    }
};


// DELETE ATTACHMENT
const deleteAttachment = async (req, res) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const attachment = task.attachments.id(
            req.params.attachmentId
        );

        if (!attachment) {
            return res.status(404).json({
                message: "Attachment not found"
            });
        }

        const filePath = path.join(
            __dirname,
            "../uploads",
            attachment.filename
        );

        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        attachment.deleteOne();

        await task.save();

        res.status(200).json({
            message: "Attachment deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete attachment",
            error: error.message
        });
    }
};


module.exports = {
    uploadAttachment,
    deleteAttachment
};