import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FiMail, FiArrowLeft } from "react-icons/fi";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccessMsg("");
    setErrorMsg("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        { email }
      );
      setSuccessMsg(response.data.message);
      setEmail("");
    } catch (error) {
      setErrorMsg(
        error.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center">
      <div className="auth-card">

        <div
          className="icon-circle"
          style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
        >
          <FiMail size={32} color="white" />
        </div>

        <h2 className="fw-bold text-center mb-2" style={{ color: "#333" }}>
          Forgot Password?
        </h2>
        <p className="text-muted text-center mb-4">
          Enter your email and we'll send you a reset link.
        </p>

        {successMsg && (
          <div className="alert alert-success alert-custom" role="alert">
            ✅ {successMsg}
          </div>
        )}

        {errorMsg && (
          <div className="alert alert-danger alert-custom" role="alert">
            ❌ {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="form-label fw-semibold">Email Address</label>
            <div className="input-group">
              <span className="input-group-text">
                <FiMail />
              </span>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary-custom btn mb-3"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" />
                Sending...
              </>
            ) : (
              "Send Reset Link"
            )}
          </button>

          <button
            type="button"
            className="btn btn-link w-100 text-muted text-decoration-none"
            onClick={() => navigate("/")}
          >
            <FiArrowLeft className="me-1" />
            Back to Home
          </button>
        </form>

      </div>
    </div>
  );
}

export default ForgotPassword;