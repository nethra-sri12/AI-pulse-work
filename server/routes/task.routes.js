const express = require("express");
const router = express.Router();

const {
    create_task,
    get_tasks,
    get_task_by_id,
    update_task,
    delete_task
} = require("../controllers/task.controller");

const auth_middleware = require("../middleware/auth.middleware");

router.use(auth_middleware);

router.post("/", create_task);
router.get("/", get_tasks);
router.get("/:id", get_task_by_id);
router.put("/:id", update_task);
router.delete("/:id", delete_task);

module.exports = router;