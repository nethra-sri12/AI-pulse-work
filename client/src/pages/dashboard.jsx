
import "./dashboard.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="dashboard-container">

            <aside className="sidebar">
                <h2>PulseWorks AI</h2>

                <p>Dashboard</p>
                <p>My Tasks</p>
                <p>Activity</p>
                <p>AI Summary</p>
                <p>Ask Your Documents</p>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </aside>

            <main className="dashboard-main">

                <header className="dashboard-header">
                    <h1>Welcome to your Dashboard</h1>
                    <p>Manage your tasks and track your progress.</p>
                </header>

                <section className="task-cards">

                    <div className="task-card">
                        <h3>All Tasks</h3>
                        <p>0</p>
                    </div>

                    <div className="task-card">
                        <h3>To Do</h3>
                        <p>0</p>
                    </div>

                    <div className="task-card">
                        <h3>Doing</h3>
                        <p>0</p>
                    </div>

                    <div className="task-card">
                        <h3>Done</h3>
                        <p>0</p>
                    </div>

                </section>

            </main>
        </div>
    );
}

export default Dashboard;
