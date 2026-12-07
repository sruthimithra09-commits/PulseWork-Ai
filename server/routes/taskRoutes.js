const express = require("express");
const router = express.Router();

// Task Controllers
const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

// Attachment Controllers
const {
    uploadAttachment,
    deleteAttachment
} = require("../controllers/attachmentController");

// Middleware
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// GET ALL TASKS
router.get("/", protect, getTasks);

// CREATE TASK
router.post("/", protect, createTask);

// GET SINGLE TASK
router.get("/:id", protect, getTaskById);

// UPDATE TASK
router.patch("/:id", protect, updateTask);

// DELETE TASK
router.delete("/:id", protect, deleteTask);

// UPLOAD ATTACHMENT
router.post(
    "/:id/attachments",
    protect,
    upload.single("file"),
    uploadAttachment
);

// DELETE ATTACHMENT
router.delete(
    "/:id/attachments/:attachmentId",
    protect,
    deleteAttachment
);

module.exports = router;