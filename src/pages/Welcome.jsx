import { useLocation, useNavigate } from "react-router-dom";
import { FiCheckCircle, FiLogOut } from "react-icons/fi";

function Welcome() {
  const location = useLocation();
  const navigate = useNavigate();

  
  const userName = location.state?.name || "User";

  
  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center">
      <div className="auth-card text-center">

        <div
          className="icon-circle"
          style={{ background: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)" }}
        >
          <FiCheckCircle size={32} color="white" />
        </div>

        <h2 className="fw-bold mb-2" style={{ color: "#333" }}>
          Welcome, {userName}! 🎉
        </h2>
        <p className="text-muted mb-4">
          You have successfully logged in with your new password.
        </p>

        <button
          className="btn-primary-custom btn"
          onClick={handleLogout}
        >
          <FiLogOut className="me-2" />
          Logout
        </button>

      </div>
    </div>
  );
}

export default Welcome;