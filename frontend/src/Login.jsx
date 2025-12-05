import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState({ message: "", type: "" });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        username,
        password,
      });

      // Show success toast
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        setToast({ message: res.data.message, type: "success" });

        setTimeout(() => navigate("/dashboard"), 1500);
      }
    } catch (err) {
      // Show error toast
      setToast({
        message: err.response?.data?.error || "Invalid username or password",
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
          maxWidth: "400px",
          border: "2px solid #778873",
          borderRadius: "12px",
        }}
      >
        <h2 className="text-center mb-4">Login</h2>

        <form onSubmit={handleLogin}>
          {/* USERNAME */}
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

          {/* PASSWORD */}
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

          {/* LOGIN BUTTON */}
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
            Login
          </button>
        </form>

        {/* REGISTER LINK */}
        <p className="text-center mt-3">
          Don't have an account?{" "}
          <a
            href="/register"
            style={{
              color: "#67B2D8",
              textDecoration: "none",
              fontWeight: "600",
            }}
            onMouseOver={(e) => (e.target.style.color = "#4a8fb8")}
            onMouseOut={(e) => (e.target.style.color = "#67B2D8")}
          >
            Register
          </a>
        </p>

        {/* Bootstrap Toast */}
        {toast.message && (
          <div
            className={`toast-container position-fixed bottom-0 end-0 p-3`}
            style={{ zIndex: 1055 }}
          >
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
    </div>
  );
};

export default Login;
