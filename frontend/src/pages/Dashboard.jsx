import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <div className="dashboard-card">
        <h1>Welcome to Dashboard!</h1>
        <p>You have successfully logged in.</p>

        <button onClick={() => navigate("/")}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;