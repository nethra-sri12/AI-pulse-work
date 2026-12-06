
const Task = require("../models/task.model");

// CREATE TASK
const create_task = async (req, res) => {
    try {
        const { title, description, priority, status, due_date } = req.body;

        if (!title || title.trim() === "") {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const task = await Task.create({
            title,
            description,
            priority,
            status,
            due_date,
            created_by: req.user.id
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL TASKS
const get_tasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            created_by: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            tasks
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET SINGLE TASK
const get_task_by_id = async (req, res) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            created_by: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({ task });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE TASK
const update_task = async (req, res) => {
    try {
        const { title, description, priority, status, due_date } = req.body;

        const updates = {};
        if (title !== undefined) updates.title = title;
        if (description !== undefined) updates.description = description;
        if (priority !== undefined) updates.priority = priority;
        if (status !== undefined) updates.status = status;
        if (due_date !== undefined) updates.due_date = due_date;

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                created_by: req.user.id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// DELETE TASK
const delete_task = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            created_by: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    create_task,
    get_tasks,
    get_task_by_id,
    update_task,
    delete_task
};