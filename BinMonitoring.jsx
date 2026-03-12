import React, { useState, useEffect } from "react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import "./BinMonitoring.css";

const COLORS = ["#22c55e", "#facc15", "#ef4444"]; // Green, Yellow, Red

function BinMonitoring({ close }) {
  // Dynamic bin data per ward
  const [bins, setBins] = useState([
    { id: 1, location: "Ward 1 - Sector 12", fill: 20, status: "Low", officer: "Rahul" },
    { id: 2, location: "Ward 2 - Market Area", fill: 65, status: "Medium", officer: "Anita" },
    { id: 3, location: "Ward 3 - Hospital Road", fill: 85, status: "Full", officer: "Vikas" },
    { id: 4, location: "Ward 4 - Bus Stand", fill: 40, status: "Medium", officer: "Suresh" },
    { id: 5, location: "Ward 5 - Railway Station", fill: 10, status: "Low", officer: "Priya" },
     { id: 6, location: "Ward 6 - Sector 18", fill: 20, status: "Low", officer: "Rahul" },
    { id: 7, location: "Ward 7 - River side ", fill: 15, status: "Medium", officer: "Annu" },
    { id: 8, location: "Ward 8 - University Road", fill: 2, status: "Full", officer: "Vikas" },
    { id: 9, location: "Ward 9 - Toenship Side", fill: 20, status: "Medium", officer: "Rakesh" },
    { id: 10, location: "Ward 10 - Railway Station2", fill: 40, status: "Low", officer: "Priya" },
  ]);

  const [alerts, setAlerts] = useState([]);

  // Dynamic bin fill simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setBins(prev =>
        prev.map(bin => {
          if (bin.fill >= 100) return bin;

          const change = Math.floor(Math.random() * 10); // 0-9% fill increase
          const newFill = Math.min(100, bin.fill + change);
          const newStatus = newFill >= 80 ? "Full" : newFill >= 40 ? "Medium" : "Low";

          // Trigger alert if bin becomes full
          if (newStatus === "Full" && bin.status !== "Full") {
            const alertMsg = `⚠ Bin Full: ${bin.location} (Officer ${bin.officer} notified)`;
            setAlerts(a => [alertMsg, ...a]);

            // Simulate sending alert to officer and alert server
            console.log(`Alert sent to Officer ${bin.officer}: Bin at ${bin.location} is FULL`);
            console.log(`Alert sent to Alert Server: ${alertMsg}`);
          }

          return { ...bin, fill: newFill, status: newStatus };
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Mark bin as cleaned
  const emptyBin = (id) => {
    const binName = bins.find(b => b.id === id).location;
    setBins(prev =>
      prev.map(b => b.id === id ? { ...b, fill: 0, status: "Low" } : b)
    );
    const alertMsg = `✅ Bin at ${binName} was cleaned.`;
    setAlerts(a => [alertMsg, ...a]);

    console.log(`Alert sent to Officer: ${alertMsg}`);
    console.log(`Alert sent to Alert Server: ${alertMsg}`);
  };

  // Prepare chart data
  const chartData = bins.map(bin => ({ name: bin.location, value: bin.fill }));

  return (
    <div className="binPage">
      <div className="binHeader">
        <button className="backBtn" onClick={close}>← Back to Dashboard</button>
        <h1>Smart Bin Monitoring</h1>
      </div>

      {/* Bin Grid */}
      <div className="binGrid">
        {bins.map(bin => (
          <div className="binCard" key={bin.id}>
            <h3>{bin.location}</h3>
            <p>Status: <strong className={`status-${bin.status.toLowerCase()}`}>{bin.status}</strong></p>
            <div className="progressContainer">
              <div
                className="progressBar"
                style={{
                  width: `${bin.fill}%`,
                  background: bin.fill > 80 ? '#ef4444' : bin.fill > 40 ? '#facc15' : '#22c55e'
                }}
              />
            </div>
            <p>Fill Level: <strong>{bin.fill}%</strong></p>
            <p>Officer: {bin.officer}</p>
            <button className="cleanBtn" onClick={() => emptyBin(bin.id)}>Mark Cleaned</button>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="charts">
        {/* Pie Chart */}
        <div className="chartBox">
          <h3>Waste Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
              >
                {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(value) => `${value}% full`} />
              <Legend layout="vertical" verticalAlign="middle" align="right" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Alerts Panel */}
        <div className="chartBox alertBox">
          <h3>Recent Notifications</h3>
          <div className="alertList">
            {alerts.length > 0 ? alerts.slice(0, 5).map((alert, i) => (
              <div key={i} className="alertItem">{alert}</div>
            )) : (
              <p style={{ color: '#888' }}>No active alerts</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BinMonitoring;