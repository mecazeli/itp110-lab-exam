import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";

const Navbar = () => {
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setShowModal(false);
    setShowToast(true);
    setTimeout(() => navigate("/login"), 1500);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav
        className="navbar navbar-expand-lg shadow-sm px-4"
        style={{
          backgroundColor: "#778873",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        {/* Website title */}
        <Link
          className="navbar-brand fw-bold text-white"
          to="/dashboard"
          style={{ fontSize: "2rem", letterSpacing: "1px" }}
        >
          ArenaZone
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {[
              { name: "Home", path: "/dashboard" },
              { name: "Teams", path: "/teams" },
              { name: "News", path: "/news" },
              { name: "Schedule", path: "/schedule" },
            ].map((item) => (
              <li className="nav-item" key={item.name}>
                <Link
                  className="nav-link text-white"
                  to={item.path}
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: isActive(item.path) ? 600 : 500,
                    borderBottom: isActive(item.path)
                      ? "2px solid white"
                      : "2px solid transparent",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.borderBottom = "2px solid white";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.borderBottom = isActive(item.path)
                      ? "2px solid white"
                      : "2px solid transparent";
                  }}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="ms-3 d-flex align-items-center">
            <FaUserCircle
              size={26}
              className="me-3 text-white"
              title="Profile"
            />
            <FaSignOutAlt
              size={26}
              style={{ cursor: "pointer", color: "#FF0000" }} // solid red
              title="Logout"
              onClick={() => setShowModal(true)}
            />
          </div>
        </div>
      </nav>

      {/* Logout Confirmation Modal */}
      {showModal && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div
              className="modal-content"
              style={{ fontFamily: "'Roboto', sans-serif" }}
            >
              <div className="modal-header">
                <h5 className="modal-title">Confirm Logout</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to logout?</p>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Logout Toast */}
      {showToast && (
        <div
          className="toast-container position-fixed bottom-0 end-0 p-3"
          style={{ zIndex: 1055 }}
        >
          <div className="toast show align-items-center text-bg-success border-0">
            <div className="d-flex">
              <div className="toast-body">Logout successful</div>
              <button
                type="button"
                className="btn-close btn-close-white me-2 m-auto"
                onClick={() => setShowToast(false)}
              ></button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
