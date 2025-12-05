import React from "react";
import Navbar from "./Navbar";

const Schedule = () => {
  const matches = [
    {
      match: "Creamline vs Petro Gazz",
      date: "2025-12-05",
      venue: "Smart Araneta Coliseum",
    },
    {
      match: "Ginebra vs TNT Tropang Giga",
      date: "2025-12-06",
      venue: "Mall of Asia Arena",
    },
    {
      match: "Creamline vs Chery Tiggo",
      date: "2025-12-10",
      venue: "PhilSports Arena",
    },
    {
      match: "Ginebra vs Magnolia Hotshots",
      date: "2025-12-12",
      venue: "Smart Araneta Coliseum",
    },
    {
      match: "Creamline vs F2 Logistics",
      date: "2025-12-15",
      venue: "PhilSports Arena",
    },
    {
      match: "Ginebra vs San Miguel Beermen",
      date: "2025-12-18",
      venue: "Mall of Asia Arena",
    },
    {
      match: "Creamline vs Akari Power Chargers",
      date: "2025-12-20",
      venue: "PhilSports Arena",
    },
    {
      match: "Ginebra vs Rain or Shine",
      date: "2025-12-22",
      venue: "Smart Araneta Coliseum",
    },
  ];

  const cardStyle = {
    border: "2px solid #D2DCB6",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    padding: "15px",
    marginBottom: "20px",
    backgroundColor: "#fff",
    transition: "transform 0.2s",
  };

  const matchStyle = {
    fontWeight: "700",
    fontSize: "1.2rem",
    color: "#452829",
    marginBottom: "5px",
  };

  const dateStyle = {
    color: "#778873",
    marginBottom: "5px",
  };

  const venueStyle = {
    fontStyle: "italic",
    color: "#D34E4E",
  };

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <h2
          style={{ color: "#452829", fontWeight: "700", marginBottom: "30px" }}
        >
          2025 Schedule: Creamline & Ginebra San Miguel
        </h2>

        {matches.map((m, idx) => (
          <div
            key={idx}
            style={cardStyle}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.02)")
            }
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <div style={matchStyle}>{m.match}</div>
            <div style={dateStyle}>Date: {m.date}</div>
            <div style={venueStyle}>Venue: {m.venue}</div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Schedule;
