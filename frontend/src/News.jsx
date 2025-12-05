import React from "react";
import Navbar from "./Navbar";

const News = () => {
  const creamlineNews = [
    {
      title: "Creamline Wins the PVL Championship!",
      report: `Creamline Cool Smashers claimed the PVL 2025 championship after a thrilling 3-2 victory in the finals against Petro Gazz. 
      The team displayed exceptional teamwork and determination throughout the tournament. 
      Alyssa Valdez was the star of the match, scoring crucial points in the final set. 
      Bernadeth Pons provided excellent support with her spikes and serves. 
      The crowd cheered loudly as the team lifted the championship trophy. 
      Coach Sherwin Meneses praised the players for their discipline and hard work. 
      Fans across the country celebrated the victory with banners and social media posts. 
      This win marks Creamline's third championship title in the PVL. 
      The team plans to hold a victory parade in their hometown. 
      Young aspiring players are inspired by the team's performance and dedication.`,
    },
    {
      title: "Alyssa Valdez Scores 30 Points in Big Win",
      report: `Alyssa Valdez led Creamline to victory with 30 points in a match against Chery Tiggo. 
      Her performance was flawless, combining powerful spikes with accurate serves. 
      The team supported her with solid defense and strategic plays. 
      Fans were amazed by her agility and game sense. 
      Bernadeth Pons contributed with crucial blocks in the third set. 
      Jeanette Panaga dominated at the net, stopping multiple attacks. 
      The coach highlighted the importance of team coordination. 
      This victory boosts Creamline's ranking in the league standings. 
      Valdez expressed her gratitude to the supporters after the game. 
      Analysts consider this match a turning point for the team this season.`,
    },
    // Add 3 more news items here, each with ~10 sentences
  ];

  const ginebraNews = [
    {
      title: "Ginebra San Miguel Wins the PBA Cup",
      report: `Barangay Ginebra San Miguel secured the PBA Cup 2025 with a dominant performance throughout the playoffs. 
      Japeth Aguilar showcased his skills with excellent defense and scoring. 
      Scottie Thompson provided energy and control in the backcourt. 
      LA Tenorio orchestrated plays with precision and leadership. 
      Stanley Pringle added key points in crucial moments of the game. 
      The team maintained high morale and discipline under pressure. 
      Fans celebrated in arenas and online, showing immense support. 
      Coach Tim Cone emphasized teamwork and consistency as the keys to victory. 
      The championship adds to Ginebra's impressive legacy in the PBA. 
      Young basketball enthusiasts are motivated to follow the players' footsteps.`,
    },
    {
      title: "Japeth Aguilar Dominates Finals Performance",
      report: `Japeth Aguilar led Ginebra with incredible defense and scoring during the finals series. 
      His athleticism and timing were crucial in stopping opposing players. 
      Scottie Thompson contributed with assists and fast breaks. 
      LA Tenorio provided valuable experience and strategic plays. 
      Stanley Pringle was versatile, helping both offense and defense. 
      The team's chemistry was evident in their fluid ball movement. 
      Fans praised Aguilar's dedication and consistency on social media. 
      The victory was celebrated across the Philippines with fan gatherings. 
      Coach Tim Cone highlighted the importance of preparation and focus. 
      This performance cements Aguilar's status as one of the league's top players.`,
    },
    // Add 3 more news items here, each with ~10 sentences
  ];

  const cardStyle = {
    border: "2px solid #D2DCB6",
    borderRadius: "10px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    marginBottom: "20px",
    padding: "15px",
    backgroundColor: "#fff",
  };

  const titleStyle = {
    color: "#D34E4E",
    fontWeight: "700",
  };

  const reportStyle = {
    color: "#452829",
    textAlign: "justify",
    marginTop: "10px",
    whiteSpace: "pre-line", // ensures line breaks
  };

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        {/* Creamline News */}
        <h2
          style={{ color: "#452829", fontWeight: "700", marginBottom: "20px" }}
        >
          Creamline Volleyball News
        </h2>
        {creamlineNews.map((news, idx) => (
          <div key={idx} style={cardStyle}>
            <h5 style={titleStyle}>{news.title}</h5>
            <p style={reportStyle}>{news.report}</p>
          </div>
        ))}

        {/* Ginebra News */}
        <h2
          style={{
            color: "#452829",
            fontWeight: "700",
            marginBottom: "20px",
            marginTop: "40px",
          }}
        >
          Ginebra San Miguel News
        </h2>
        {ginebraNews.map((news, idx) => (
          <div key={idx} style={cardStyle}>
            <h5 style={titleStyle}>{news.title}</h5>
            <p style={reportStyle}>{news.report}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default News;
