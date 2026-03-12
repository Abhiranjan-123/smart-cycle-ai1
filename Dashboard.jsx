import React from "react";

function Dashboard({ 
  openBinMonitoring, 
  openOfficerManagement, 
  openAlerts, 
  openAnalytics 
}) {

  const cards = [
    {
      title: "Smart Bin Monitoring",
      icon: "🗑️",
      action: openBinMonitoring,
    },
    {
      title: "Waste Analytics",
      icon: "📊",
      action: openAnalytics,
    },
    {
      title: "Officer Management",
      icon: "👮",
      action: openOfficerManagement,
    },
    {
      title: "Alerts",
      icon: "🚨",
      action: openAlerts,
    },
    {
      title: "Activity Logs",
      icon: "📜",
      action: () => alert("Activity Logs coming soon"),
    },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>SmartCycle AI Dashboard</h1>

      <div style={styles.grid}>
        {cards.map((card, index) => (
          <div
            key={index}
            style={styles.card}
            onClick={card.action}
          >
            <div style={styles.icon}>{card.icon}</div>
            <h3>{card.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px 20px",
    textAlign: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg,#1f2937,#111827)",
    color: "white",
  },
  heading: {
    fontSize: "32px",
    marginBottom: "30px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    maxWidth: "900px",
    margin: "auto",
  },
  card: {
    background: "#ffffff",
    color: "#111",
    padding: "30px 20px",
    borderRadius: "15px",
    cursor: "pointer",
    boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
    transition: "0.3s",
    fontSize: "18px",
  },
  icon: {
    fontSize: "40px",
    marginBottom: "10px",
  },
};

export default Dashboard;