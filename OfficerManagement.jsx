import React, { useEffect } from "react";
import "./OfficerManagement.css";

function OfficerManagement({ bins, setBins, officers, setOfficers, alerts, setAlerts, close }) {

  // Mark bin as cleaned by officer
  const handleProgress = (officerId, binId) => {
    setBins(prev =>
      prev.map(b => b.id === binId ? { ...b, fill: 0, status: "Low" } : b)
    );

    const binName = bins.find(b => b.id === binId).location;
    const officerName = officers.find(o => o.id === officerId).name;
    const alertMsg = `✅ Officer ${officerName} cleaned ${binName}`;
    setAlerts(prev => [alertMsg, ...prev]);
  };

  // Generate alerts if officer didn't clean full bins
  const generatePendingAlerts = () => {
    officers.forEach(officer => {
      officer.bins.forEach(binId => {
        const bin = bins.find(b => b.id === binId);
        if (bin.fill >= 80 && bin.status === "Full") {
          const alertMsg = `⚠ Officer ${officer.name} did not clean ${bin.location}!`;
          if (!alerts.includes(alertMsg)) setAlerts(prev => [alertMsg, ...prev]);
        }
      });
    });
  };

  useEffect(() => {
    const interval = setInterval(generatePendingAlerts, 10000);
    return () => clearInterval(interval);
  }, [bins, officers, alerts]);

  return (
    <div className="officerPage">
      <div className="officerHeader">
        <button className="backBtn" onClick={close}>← Back</button>
        <h2>Officer Management</h2>
      </div>

      <div className="officerGrid">
        {officers.map(officer => (
          <div className="officerCard" key={officer.id}>
            <h3>{officer.name}</h3>
            <ul className="binList">
              {officer.bins.map(binId => {
                const bin = bins.find(b => b.id === binId);
                return (
                  <li key={binId} className={`binItem status-${bin.status.toLowerCase()}`}>
                    <div>
                      <strong>{bin.location}</strong> - {bin.fill}% full
                      <span className="statusText">{bin.status}</span>
                    </div>
                    <button 
                      disabled={bin.status === "Low"} 
                      onClick={() => handleProgress(officer.id, binId)}
                      className={bin.status !== "Low" ? "cleanBtn active" : "cleanBtn"}
                    >
                      {bin.status !== "Low" ? "Mark Cleaned" : "Cleaned"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="alertBox">
        <h3>Recent Alerts</h3>
        {alerts.length === 0 ? (
          <p>No active alerts</p>
        ) : (
          <ul>
            {alerts.slice(0, 10).map((alert, i) => (
              <li key={i}>{alert}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default OfficerManagement;