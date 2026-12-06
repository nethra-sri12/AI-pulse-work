



import { useState, useEffect } from "react";
import api from "../services/api";

function Attachments() {
    const [tasks, setTasks] = useState([]);
    const [attachments, setAttachments] = useState([]);
    const [taskId, setTaskId] = useState("");
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // FETCH TASKS
    const fetchTasks = async () => {
        try {
            const response = await api.get("/tasks");
            const taskList = response.data.tasks || [];

            setTasks(taskList);

            if (taskList.length > 0) {
                setTaskId((previous) => previous || taskList[0]._id);
            }
        } catch (error) {
            console.error("Task Error:", error.response?.data || error.message);
            setMessage("Unable to load tasks.");
        }
    };

    // FETCH ATTACHMENTS
    const fetchAttachments = async () => {
        try {
            const response = await api.get("/attachments");
            setAttachments(response.data.attachments || []);
        } catch (error) {
            console.error(
                "Attachment Error:",
                error.response?.data || error.message
            );

            setMessage(
                `Error ${error.response?.status || ""}: ${
                    error.response?.data?.message || error.message
                }`
            );
        }
    };

    useEffect(() => {
        fetchTasks();
        fetchAttachments();
    }, []);

    // UPLOAD IMAGE
    const handleUpload = async (event) => {
        event.preventDefault();

        if (!taskId || !file) {
            setMessage("Please select a task and an image.");
            return;
        }

        if (!["image/png", "image/jpeg"].includes(file.type)) {
            setMessage("Only PNG and JPG images are allowed.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setMessage("Image size must be below 5 MB.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {
            setLoading(true);
            setMessage("Uploading image...");

            const response = await api.post(
                `/attachments/${taskId}/upload`,
                formData
            );

            setMessage(
                response.data.message || "Image uploaded successfully!"
            );

            setFile(null);
            event.target.reset();

            await fetchAttachments();

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Image upload failed."
            );
        } finally {
            setLoading(false);
        }
    };

    // DELETE IMAGE
    const handleDelete = async (attachment) => {
        if (!window.confirm("Are you sure you want to delete this image?")) {
            return;
        }

        try {
            await api.delete(
                `/attachments/${attachment.task._id}/${attachment._id}`
            );

            setMessage("Attachment deleted successfully!");
            await fetchAttachments();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to delete attachment."
            );
        }
    };

    return (
        <div style={{ padding: "30px" }}>
            <h1>Attachments</h1>
            <p>Upload and manage your task images here.</p>

            <h2>Upload Image</h2>

            <form onSubmit={handleUpload}>
                <label>Select Task:</label>
                <br />

                <select
                    value={taskId}
                    onChange={(event) => setTaskId(event.target.value)}
                    required
                >
                    <option value="">Choose a task</option>

                    {tasks.map((task) => (
                        <option key={task._id} value={task._id}>
                            {task.title}
                        </option>
                    ))}
                </select>

                <br /><br />

                <label>Select Image:</label>
                <br />

                <input
                    type="file"
                    accept=".png,.jpg,.jpeg"
                    onChange={(event) =>
                        setFile(event.target.files[0] || null)
                    }
                />

                <p>
                    {file ? `Selected: ${file.name}` : "No file selected"}
                </p>

                <button type="submit" disabled={loading || !taskId}>
                    {loading ? "Uploading..." : "Upload Image"}
                </button>
            </form>

            <p>{message}</p>
            <p>PNG/JPG only. Maximum size: 5 MB.</p>

            <hr />

            <h2>Uploaded Images ({attachments.length})</h2>

            {attachments.length === 0 ? (
                <p>No images uploaded yet.</p>
            ) : (
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                        gap: "20px"
                    }}
                >
                    {attachments.map((attachment) => (
                        <div
                            key={attachment._id}
                            style={{
                                padding: "15px",
                                border: "1px solid #ddd",
                                borderRadius: "10px"
                            }}
                        >
                            <img
                                src={`http://localhost:5000/uploads/${encodeURIComponent(attachment.filename)}`}
                                alt={attachment.original_name}
                                style={{
                                    width: "100%",
                                    height: "160px",
                                    objectFit: "cover",
                                    borderRadius: "8px"
                                }}
                            />

                            <h3>{attachment.original_name}</h3>

                            <p>
                                Task: {attachment.task?.title || "Unknown"}
                            </p>

                            <button
                                onClick={() => handleDelete(attachment)}
                            >
                                Delete
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Attachments;
