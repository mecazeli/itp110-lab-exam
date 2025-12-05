import React from "react";
import Navbar from "./Navbar";

const Teams = () => {
  const creamlinePlayers = [
    {
      name: "Bernadeth Pons",
      position: "Outside Hitter",
      img: "https://sports.inquirer.net/files/2023/06/IMG_1405_PVL-Invitational-Conference-Creamline-vs-Chery-Tiggo_Bernadeth-Pons-scaled.jpg",
      description:
        "Filipina volleyball outside hitter of Creamline Cool Smashers.",
    },
    {
      name: "Kyla Atienza",
      position: "Libero",
      img: "https://fastbreak.com.ph/wp-content/uploads/2023/02/FASTBREAK-Kyla-Atienza.jpg",
      description: "Libero known for her excellent defensive skills.",
    },
    {
      name: "Jeanette Panaga",
      position: "Middle Blocker",
      img: "https://tse4.mm.bing.net/th/id/OIP.9sUxD26dJwTaIcYKr_NS-wHaE8?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      description: "Strong middle blocker in the PVL.",
    },
    {
      name: "Alyssa Valdez",
      position: "Wing Spiker",
      img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjEpdf5aQ2H5jHwyS3LJf_jGZNJwAdUFXM7CKCpEcDOc-CSmi6BF9Nes-Iqtmugpz7hn3ZxIYgNOYiNhGYFEVm6EuNcx2eDxnHzdw6Vs8ZGAfNI0v8RvygxUfJUZRHL0j80PjpFJd6uBMdYKCoPG8hSyt7Hm59VAPz0reRdnKwszmTQCqJUVxYyffz4Gg/s2048/alyssa%20valdez.jpg",
      description: "Veteran wing spiker and former national team member.",
    },
  ];

  const ginebraPlayers = [
    {
      name: "Japeth Aguilar",
      position: "Forward / Center",
      img: "https://img-s-msn-com.akamaized.net/tenant/amp/entityid/AA1RvgR7.img?w=768&h=576&m=6&x=800&y=210&s=166&d=166",
      description: "Veteran PBA player for Barangay Ginebra San Miguel.",
    },
    {
      name: "Scottie Thompson",
      position: "Guard",
      img: "https://1cms-img.imgix.net/ISKATI%20BGSM.jpg?auto=compress",
      description: "Dynamic guard, known for all‑around play.",
    },
    {
      name: "LA Tenorio",
      position: "Point Guard",
      img: "https://tse3.mm.bing.net/th/id/OIP.U8lcHkY8LeItprg9wHv5iwAAAA?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      description: "Seasoned point guard with veteran leadership.",
    },
    {
      name: "Stanley Pringle",
      position: "Guard / Forward",
      img: "https://dashboard.pba.ph/assets/news/4B4A9017.jpg",
      description: "Versatile perimeter player for Ginebra.",
    },
  ];

  const cardStyle = {
    border: "2px solid #D2DCB6",
    borderRadius: "10px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
    overflow: "hidden",
    textAlign: "center",
  };

  const imageStyle = {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  };

  const textNameStyle = {
    color: "#D34E4E",
    fontWeight: "600",
    marginBottom: "0.5rem",
  };

  const textPositionStyle = {
    color: "#778873",
    marginBottom: "0.75rem",
    fontStyle: "italic",
  };

  const textDescStyle = {
    color: "#452829",
    padding: "0 1rem 1rem",
    textAlign: "center",
    fontSize: "0.9rem",
  };

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        {/* Creamline Section */}
        <h2 className="mb-4" style={{ color: "#452829", fontWeight: "700" }}>
          Creamline Volleyball
        </h2>
        <div className="row mb-5">
          {creamlinePlayers.map((player, idx) => (
            <div key={idx} className="col-md-3 col-sm-6 mb-4">
              <div
                className="card"
                style={cardStyle}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "scale(1.03)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <img
                  src={player.img}
                  alt={player.name}
                  style={imageStyle}
                  onError={(e) =>
                    (e.currentTarget.src =
                      "https://via.placeholder.com/200x200?text=No+Image")
                  }
                />
                <div className="card-body">
                  <h5 style={textNameStyle}>{player.name}</h5>
                  <p style={textPositionStyle}>{player.position}</p>
                  <p style={textDescStyle}>{player.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Ginebra Section */}
        <h2 className="mb-4" style={{ color: "#452829", fontWeight: "700" }}>
          Ginebra San Miguel
        </h2>
        <div className="row">
          {ginebraPlayers.map((player, idx) => (
            <div key={idx} className="col-md-3 col-sm-6 mb-4">
              <div
                className="card"
                style={cardStyle}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "scale(1.03)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <img
                  src={player.img}
                  alt={player.name}
                  style={imageStyle}
                  onError={(e) =>
                    (e.currentTarget.src =
                      "https://via.placeholder.com/200x200?text=No+Image")
                  }
                />
                <div className="card-body">
                  <h5 style={textNameStyle}>{player.name}</h5>
                  <p style={textPositionStyle}>{player.position}</p>
                  <p style={textDescStyle}>{player.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Teams;
