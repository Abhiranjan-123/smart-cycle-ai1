import React, { useState, useEffect } from "react";
import "./Alerts.css";
import alertSound from "../assets/alert.mp3"; // Add a small alert sound file in assets

function Alerts({ bins, alerts, setAlerts }) {
  const [newAlert, setNewAlert] = useState(false);

  // Generate dynamic alerts when bin status is Full
  useEffect(() => {
    bins.forEach(bin => {
      if (bin.status === "Full") {
        const alertMsg = `🚨 Bin Full: ${bin.location}`;
        if (!alerts.includes(alertMsg)) {
          setAlerts(prev => [alertMsg, ...prev]);
          setNewAlert(true);

          // Play sound
          const audio = new Audio(alertSound);
          audio.play();
        }
      }
    });
  }, [bins]);

  // Flash effect for new alert
  useEffect(() => {
    if (newAlert) {
      const timer = setTimeout(() => setNewAlert(false), 2000); // flash for 2 sec
      return () => clearTimeout(timer);
    }
  }, [newAlert]);

  return (
    <div className={`alertPage ${newAlert ? "flashRed" : ""}`}>
      <div className="alertHeader">
        <h2>Bin Alerts</h2>
        {newAlert && <span className="alertBadge">NEW ALERT!</span>}
      </div>

      {alerts.length === 0 ? (
        <p>No active alerts</p>
      ) : (
        <ul className="alertList">
          {alerts.map((alert, i) => (
            <li key={i}>{alert}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Alerts;