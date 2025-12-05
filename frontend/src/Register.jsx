import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

const Register = () => {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [toast, setToast] = useState({ message: "", type: "" });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setToast({ message: "Invalid email format", type: "danger" });
      return;
    }

    if (password !== confirmPassword) {
      setToast({ message: "Passwords do not match", type: "danger" });
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/register", {
        fullName,
        username,
        email,
        password,
      });

      setToast({ message: res.data.message, type: "success" });

      setTimeout(() => navigate("/login"), 1500); // redirect
    } catch (err) {
      setToast({
        message: err.response?.data?.error || "Registration failed",
        type: "danger",
      });
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div
        className="card p-4 shadow"
        style={{
          width: "100%",
          maxWidth: "500px",
          border: "2px solid #778873",
          borderRadius: "12px",
        }}
      >
        <h2 className="text-center mb-4">Register</h2>
        <form onSubmit={handleRegister}>
          {/* Full Name */}
          <div className="mb-3 input-group">
            <span
              className="input-group-text"
              style={{
                backgroundColor: "#f1f3e0",
                border: "2px solid #778873",
                borderRight: "none",
              }}
            >
              <FaUser />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              style={{
                border: "2px solid #778873",
                borderLeft: "none",
                borderRadius: "0 8px 8px 0",
              }}
            />
          </div>

          {/* Username */}
          <div className="mb-3 input-group">
            <span
              className="input-group-text"
              style={{
                backgroundColor: "#f1f3e0",
                border: "2px solid #778873",
                borderRight: "none",
              }}
            >
              <FaUser />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{
                border: "2px solid #778873",
                borderLeft: "none",
                borderRadius: "0 8px 8px 0",
              }}
            />
          </div>

          {/* Email */}
          <div className="mb-3 input-group">
            <span
              className="input-group-text"
              style={{
                backgroundColor: "#f1f3e0",
                border: "2px solid #778873",
                borderRight: "none",
              }}
            >
              <FaEnvelope />
            </span>
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                border: "2px solid #778873",
                borderLeft: "none",
                borderRadius: "0 8px 8px 0",
              }}
            />
          </div>

          {/* Password */}
          <div className="mb-3 input-group">
            <span
              className="input-group-text"
              style={{
                backgroundColor: "#f1f3e0",
                border: "2px solid #778873",
                borderRight: "none",
              }}
            >
              <FaLock />
            </span>
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                border: "2px solid #778873",
                borderLeft: "none",
                borderRadius: "0 8px 8px 0",
              }}
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-3 input-group">
            <span
              className="input-group-text"
              style={{
                backgroundColor: "#f1f3e0",
                border: "2px solid #778873",
                borderRight: "none",
              }}
            >
              <FaLock />
            </span>
            <input
              type="password"
              className="form-control"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              style={{
                border: "2px solid #778873",
                borderLeft: "none",
                borderRadius: "0 8px 8px 0",
              }}
            />
          </div>

          <button
            type="submit"
            className="btn w-100"
            style={{
              backgroundColor: "#778873",
              border: "none",
              color: "white",
              fontWeight: "600",
            }}
          >
            Register
          </button>
        </form>

        <p className="text-center mt-3" style={{ marginBottom: 0 }}>
          Already have an account?{" "}
          <a
            href="/login"
            style={{
              color: "#67B2D8",
              textDecoration: "none",
              fontWeight: "600",
            }}
          >
            Login
          </a>
        </p>
      </div>

      {/* Bootstrap Toast */}
      {toast.message && (
        <div className="toast-container position-fixed bottom-0 end-0 p-3">
          <div
            className={`toast show align-items-center text-bg-${toast.type} border-0`}
          >
            <div className="d-flex">
              <div className="toast-body">{toast.message}</div>
              <button
                type="button"
                className="btn-close btn-close-white me-2 m-auto"
                onClick={() => setToast({ message: "", type: "" })}
              ></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Register;
