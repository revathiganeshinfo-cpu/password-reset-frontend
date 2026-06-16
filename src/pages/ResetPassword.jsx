import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiLock, FiEye, FiEyeOff, FiArrowLeft } from "react-icons/fi";

function ResetPassword() {
  const { token } = useParams(); 
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const verifyToken = async () => {
      try {
        await axios.get(
          `http://localhost:5000/api/auth/reset-password/${token}`
        );
        setTokenValid(true);
      } catch (error) {
        setTokenValid(false);
        setErrorMsg(
          error.response?.data?.message ||
            "Reset link is invalid or has expired."
        );
      } finally {
        setVerifying(false);
      }
    };

    verifyToken();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccessMsg("");
    setErrorMsg("");

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match!");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters!");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        `http://localhost:5000/api/auth/reset-password/${token}`,
        { password }
      );
      setSuccessMsg(response.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (error) {
      setErrorMsg(
        error.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (verifying) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="auth-card text-center">
          <div className="spinner-border text-primary mb-3" />
          <p className="text-muted">Verifying reset link...</p>
        </div>
      </div>
    );
  }

  if (!tokenValid) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="auth-card text-center">

          <div
            className="icon-circle"
            style={{ background: "#ffe0e0" }}
          >
            <FiLock size={32} color="#e53935" />
          </div>

          <h4 className="fw-bold mb-2" style={{ color: "#e53935" }}>
            Link Expired!
          </h4>
          <p className="text-muted mb-4">{errorMsg}</p>

          <button
            className="btn-primary-custom btn mb-3"
            onClick={() => navigate("/forgot-password")}
          >
            Request New Reset Link
          </button>

          <button
            className="btn btn-link w-100 text-muted text-decoration-none"
            onClick={() => navigate("/")}
          >
            <FiArrowLeft className="me-1" />
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center">
      <div className="auth-card">

        <div
          className="icon-circle"
          style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
        >
          <FiLock size={32} color="white" />
        </div>

         <h2 className="fw-bold text-center mb-2" style={{ color: "#333" }}>
          Reset Password
        </h2>
        <p className="text-muted text-center mb-4">
          Enter your new password below.
        </p>

         {successMsg && (
          <div className="alert alert-success alert-custom" role="alert">
            ✅ {successMsg} Redirecting...
          </div>
        )}

         {errorMsg && (
          <div className="alert alert-danger alert-custom" role="alert">
            ❌ {errorMsg}
          </div>
        )}

         {!successMsg && (
          <form onSubmit={handleSubmit}>

             <div className="mb-3">
              <label className="form-label fw-semibold">New Password</label>
              <div className="input-group">
                <span className="input-group-text">
                  <FiLock />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                 <button
                  type="button"
                  className="input-group-text btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

             <div className="mb-4">
              <label className="form-label fw-semibold">Confirm Password</label>
              <div className="input-group">
                <span className="input-group-text">
                  <FiLock />
                </span>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  className="form-control"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                 <button
                  type="button"
                  className="input-group-text btn"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </button>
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
                  Resetting...
                </>
              ) : (
                "Reset Password"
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
        )}

      </div>
    </div>
  );
}

export default ResetPassword;