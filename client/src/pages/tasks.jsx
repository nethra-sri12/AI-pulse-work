
import { useState, useEffect } from "react";
import api from "../services/api";

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState("All");

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [status, setStatus] = useState("To do");

    const [editingId, setEditingId] = useState(null);

    const fetchTasks = async () => {
        try {
            const response = await api.get("/tasks");
            setTasks(response.data.tasks || []);
        } catch (error) {
            alert(error.response?.data?.message || "Unable to load tasks");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const createTask = async (event) => {
        event.preventDefault();

        try {
            await api.post("/tasks", {
                title,
                description,
                priority,
                status
            });

            setTitle("");
            setDescription("");
            setPriority("Medium");
            setStatus("To do");

            fetchTasks();
            alert("Task created successfully!");
        } catch (error) {
            alert(error.response?.data?.message || "Unable to create task");
        }
    };

    const editTask = (task) => {
        setEditingId(task._id);
        setTitle(task.title);
        setDescription(task.description || "");
        setPriority(task.priority);
        setStatus(task.status);
    };

    const updateTask = async (event) => {
        event.preventDefault();

        try {
            await api.put(`/tasks/${editingId}`, {
                title,
                description,
                priority,
                status
            });

            setEditingId(null);
            setTitle("");
            setDescription("");
            setPriority("Medium");
            setStatus("To do");

            fetchTasks();
            alert("Task updated successfully!");
        } catch (error) {
            alert(error.response?.data?.message || "Unable to update task");
        }
    };

    const deleteTask = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            await api.delete(`/tasks/${id}`);
            setTasks((previousTasks) =>
                previousTasks.filter((task) => task._id !== id)
            );

            alert("Task deleted successfully!");
        } catch (error) {
            alert(error.response?.data?.message || "Unable to delete task");
        }
    };

    const filteredTasks = filter === "All"
        ? tasks
        : tasks.filter((task) => task.status === filter);

    return (
        <div style={{ padding: "30px" }}>
            <h1>My Tasks</h1>
            <p>Manage all your tasks here.</p>

            <h2>{editingId ? "Edit Task" : "Create New Task"}</h2>

            <form onSubmit={editingId ? updateTask : createTask}>
                <input
                    type="text"
                    placeholder="Task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <br /><br />

                <textarea
                    placeholder="Task description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <br /><br />

                <label>Priority: </label>
                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                </select>

                <br /><br />

                <label>Status: </label>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="To do">To do</option>
                    <option value="Doing">Doing</option>
                    <option value="Done">Done</option>
                </select>

                <br /><br />

                <button type="submit">
                    {editingId ? "Save Changes" : "Create Task"}
                </button>

                {editingId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditingId(null);
                            setTitle("");
                            setDescription("");
                            setPriority("Medium");
                            setStatus("To do");
                        }}
                    >
                        Cancel
                    </button>
                )}
            </form>

            <hr />

            <h2>Task List ({tasks.length})</h2>

            <div>
                {["All", "To do", "Doing", "Done"].map((item) => (
                    <button
                        key={item}
                        onClick={() => setFilter(item)}
                    >
                        {item}
                    </button>
                ))}
            </div>

            {filteredTasks.length === 0 ? (
                <p>No tasks found.</p>
            ) : (
                filteredTasks.map((task) => (
                    <div
                        key={task._id}
                        style={{
                            background: "#f4f4f4",
                            padding: "15px",
                            margin: "15px 0",
                            borderRadius: "10px"
                        }}
                    >
                        <h3>{task.title}</h3>
                        <p>{task.description}</p>
                        <p>Priority: {task.priority}</p>
                        <p>Status: {task.status}</p>

                        <button onClick={() => editTask(task)}>
                            Edit
                        </button>

                        <button onClick={() => deleteTask(task._id)}>
                            Delete
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default Tasks;
