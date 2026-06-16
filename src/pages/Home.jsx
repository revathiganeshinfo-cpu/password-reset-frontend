import { useNavigate } from "react-router-dom";
import { FiLock } from "react-icons/fi";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center">
      <div className="auth-card text-center">

     
        <div
          className="icon-circle mx-auto mb-4"
          style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
        >
          <FiLock size={32} color="white" />
        </div>

        <h2 className="fw-bold mb-2" style={{ color: "#333" }}>
          Welcome Back!
        </h2>
        <p className="text-muted mb-4">
          Test the Password Reset Flow
        </p>

        <button
          className="btn-primary-custom btn"
          onClick={() => navigate("/forgot-password")}
        >
          Forgot Password? Reset Here
        </button>

      </div>
    </div>
  );
}

export default Home;