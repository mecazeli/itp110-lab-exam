import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import Navbar from "./Navbar";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const openAddModal = () => {
    setEditingTask(null);
    setTitle("");
    setDescription("");
    setShowModal(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description || "");
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTask) {
        await axios.put(
          `http://localhost:5000/api/tasks/${editingTask._id}`,
          { title, description },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(
          "http://localhost:5000/api/tasks",
          { title, description },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
      setShowModal(false);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleDone = async (task) => {
    try {
      await axios.put(
        `http://localhost:5000/api/tasks/${task._id}/done`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        {/* Header + Add Button */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 style={{ color: "#452829" }}>Sports Task Dashboard</h2>
          <button
            className="btn"
            onClick={openAddModal}
            style={{
              backgroundColor: "#D34E4E",
              color: "white",
              fontWeight: "600",
            }}
          >
            <FaPlus className="me-2" /> Add Task
          </button>
        </div>

        {/* Tasks */}
        <div className="row">
          {tasks.map((task) => (
            <div key={task._id} className="col-md-4 mb-3">
              <div
                className="card shadow-sm p-3"
                style={{ border: "2px solid #D2DCB6" }}
              >
                <div className="d-flex align-items-center mb-2">
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleDone(task)}
                    className="form-check-input me-2"
                    style={{
                      backgroundColor: task.done ? "#D34E4E" : "#ffffff",
                      borderColor: "#D34E4E",
                      width: "18px",
                      height: "18px",
                    }}
                  />
                  <h5
                    style={{
                      textDecoration: task.done ? "line-through" : "none",
                      color: "#452829",
                      margin: 0,
                    }}
                  >
                    {task.title} {task.done && "(Done)"}
                  </h5>
                </div>
                <p
                  style={{
                    color: task.done ? "#6c757d" : "#000",
                    textAlign: "justify",
                  }}
                >
                  {task.description}
                </p>
                <div className="d-flex justify-content-end">
                  <button
                    className="btn btn-sm btn-outline-success me-2"
                    onClick={() => openEditModal(task)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => deleteTask(task._id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <>
          <div
            className="position-fixed top-0 start-0 w-100 h-100 bg-dark opacity-50"
            onClick={() => setShowModal(false)}
            style={{ zIndex: 1040 }}
          ></div>

          <div
            className="position-fixed top-50 start-50 translate-middle"
            style={{
              zIndex: 1050,
              minWidth: "300px",
              maxWidth: "500px",
              width: "90%",
            }}
          >
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  {editingTask ? "Edit Task" : "Add Task"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="card-body">
                  <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows="3"
                    ></textarea>
                  </div>
                </div>
                <div className="card-footer d-flex justify-content-end">
                  <button
                    type="button"
                    className="btn btn-secondary me-2"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn"
                    style={{
                      backgroundColor: "#D34E4E",
                      color: "white",
                      fontWeight: "600",
                    }}
                  >
                    {editingTask ? "Update" : "Add"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Dashboard;
