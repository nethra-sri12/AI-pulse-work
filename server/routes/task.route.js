
const express = require("express");
const router = express.Router();

// Import Task Controllers
const {
    create_task,
    get_tasks,
    get_task_by_id,
    update_task,
    delete_task
} = require("../controllers/task.controller");

// Import Authentication Middleware
const auth_middleware = require("../middleware/auth.middleware");

// Protect all task routes
router.use(auth_middleware);

// CREATE TASK
router.post("/", create_task);

// GET ALL TASKS
router.get("/", get_tasks);

// GET SINGLE TASK
router.get("/:id", get_task_by_id);

// UPDATE TASK
router.put("/:id", update_task);

// DELETE TASK
router.delete("/:id", delete_task);

module.exports = router;
