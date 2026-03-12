import "./App.css";
import { useState, useEffect, useRef } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import BinMonitoring from "./pages/BinMonitoring"; 
import OfficerManagement from "./pages/OfficerManagement";
import Alerts from "./pages/Alerts";          // NEW
import Analytics from "./pages/Analytics";    // NEW

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [showBinMonitoring, setShowBinMonitoring] = useState(false);
  const [showOfficerManagement, setShowOfficerManagement] = useState(false);
  const [showAlerts, setShowAlerts] = useState(false);       // NEW
  const [showAnalytics, setShowAnalytics] = useState(false); // NEW

  const menuRef = useRef();

  // Shared data for bins and officers
  const [bins, setBins] = useState([
    { id: 1, location: "Ward 1 - Sector 12", fill: 20, status: "Low", officer: "Rahul" },
    { id: 2, location: "Ward 2 - Market Area", fill: 65, status: "Medium", officer: "Anita" },
    { id: 3, location: "Ward 3 - Hospital Road", fill: 85, status: "Full", officer: "Vikas" },
    { id: 4, location: "Ward 4 - Bus Stand", fill: 40, status: "Medium", officer: "Suresh" },
    { id: 5, location: "Ward 5 - Railway Station", fill: 10, status: "Low", officer: "Priya" },
  ]);

  const [officers, setOfficers] = useState([
    { id: 1, name: "Rahul", bins: [1] },
    { id: 2, name: "Anita", bins: [2] },
    { id: 3, name: "Vikas", bins: [3] },
    { id: 4, name: "Suresh", bins: [4] },
    { id: 5, name: "Priya", bins: [5] },
  ]);

  const [alerts, setAlerts] = useState([]);

  /* ===========================
     ADDED: EXPLOSIVE ALERT STATE
  ============================ */

  const [explosiveAlert, setExplosiveAlert] = useState(false);
  const [explosiveLocation, setExplosiveLocation] = useState("");

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ===========================
     ADDED: AUTO EXPLOSIVE DETECTION
     TRIGGERS AFTER 30 SECONDS
  ============================ */

  useEffect(() => {

    const timer = setTimeout(() => {

      const randomBin = bins[Math.floor(Math.random() * bins.length)];

      const alertData = {
        id: Date.now(),
        type: "SECURITY ALERT",
        location: randomBin.location,
        message: "🚨 Explosive material detected in dustbin!",
        time: new Date().toLocaleString(),
        action: "Local police station notified"
      };

      setAlerts(prev => [alertData, ...prev]);

      setExplosiveLocation(randomBin.location);
      setExplosiveAlert(true);

      const alarm = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg");
      alarm.play();

      console.log("🚓 ALERT SENT TO LOCAL POLICE STATION:", alertData);

    }, 10000);

    return () => clearTimeout(timer);

  }, []);

  return (
    <div className="container">
      {/* Navbar */}
      <nav className="navbar" ref={menuRef}>
        <h2 className="logo" onClick={() => {
          setShowDashboard(false);
          setShowBinMonitoring(false);
          setShowOfficerManagement(false); 
          setShowAlerts(false);
          setShowAnalytics(false);
        }}>
          SmartCycle AI
        </h2>
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>☰</div>
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li onClick={() => {
            setShowDashboard(false);
            setShowBinMonitoring(false);
            setShowOfficerManagement(false);
            setShowAlerts(false);
            setShowAnalytics(false);
            setMenuOpen(false);
          }}>Home</li>
          <li onClick={() => {
            setShowDashboard(true);
            setShowBinMonitoring(false);
            setShowOfficerManagement(false);
            setShowAlerts(false);
            setShowAnalytics(false);
            setMenuOpen(false);
          }}>Dashboard</li>
          <li onClick={() => {
            setShowDashboard(false);
            setShowBinMonitoring(false);
            setShowOfficerManagement(true);
            setShowAlerts(false);
            setShowAnalytics(false);
            setMenuOpen(false);
          }}>Officer Management</li>
          <li onClick={() => {
            setShowDashboard(false);
            setShowBinMonitoring(false);
            setShowOfficerManagement(false);
            setShowAlerts(true);
            setShowAnalytics(false);
            setMenuOpen(false);
          }}>Alerts</li>
          <li onClick={() => {
            setShowDashboard(false);
            setShowBinMonitoring(false);
            setShowOfficerManagement(false);
            setShowAlerts(false);
            setShowAnalytics(true);
            setMenuOpen(false);
          }}>Analytics</li>
          <li>Features</li>
          <li>Contact</li>
          <li className="auth" onClick={() => {setShowLogin(true); setMenuOpen(false);}}>Sign In</li>
        </ul>
      </nav>

     {/* Main Content Area */}
<main className="main-content">
  {/* Dashboard */}
  {showDashboard && !showBinMonitoring && !showOfficerManagement && !showAlerts && !showAnalytics && (
    <Dashboard
      openBinMonitoring={() => setShowBinMonitoring(true)}
      openOfficerManagement={() => setShowOfficerManagement(true)}
      openAlerts={() => setShowAlerts(true)}
      openAnalytics={() => setShowAnalytics(true)}
      close={() => setShowDashboard(false)}
    />
  )}

        {/* Bin Monitoring */}
        {showBinMonitoring && (
          <BinMonitoring
            bins={bins}
            setBins={setBins}
            alerts={alerts}
            setAlerts={setAlerts}
            close={() => setShowBinMonitoring(false)}
          />
        )}

        {/* Officer Management */}
        {showOfficerManagement && (
          <OfficerManagement
            bins={bins}
            setBins={setBins}
            officers={officers}
            setOfficers={setOfficers}
            alerts={alerts}
            setAlerts={setAlerts}
            close={() => setShowOfficerManagement(false)}
          />
        )}

        {/* Alerts Page */}
        {showAlerts && (
          <Alerts
            bins={bins}
            alerts={alerts}
            setAlerts={setAlerts}
            close={() => setShowAlerts(false)}
          />
        )}

        {/* Analytics Page */}
        {showAnalytics && (
          <Analytics
            bins={bins}
            close={() => setShowAnalytics(false)}
          />
        )}

        {/* Landing Page */}
        {!showDashboard && !showBinMonitoring && !showOfficerManagement && !showAlerts && !showAnalytics && !showLogin && !showSignup && (
          <>
            <section className="hero">
              <h1>AI-Driven Circular Waste Intelligence System</h1>
              <p>
                A smart platform that uses AI, IoT, and data analytics to improve
                waste segregation, optimize garbage collection routes, and build
                cleaner and smarter cities.
              </p>
              <button className="btn" onClick={() => setShowDashboard(true)}>
                Explore Dashboard
              </button>
            </section>

            <section className="features">
              <div className="card">
                <h3>AI Waste Detection</h3>
                <p>AI automatically identifies biodegradable, recyclable, and hazardous waste.</p>
              </div>
              <div className="card">
                <h3>Smart IoT Bins</h3>
                <p>Sensors track bin fill levels and send real-time data to the system.</p>
              </div>
              <div className="card">
                <h3>Route Optimization</h3>
                <p>Garbage trucks follow the shortest route based on smart bin data.</p>
              </div>
              <div className="card">
                <h3>Citizen Rewards</h3>
                <p>Citizens earn points for proper waste segregation and responsible behavior.</p>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Auth Modals */}
      {showLogin && (
        <Login 
          close={() => setShowLogin(false)} 
          openSignup={() => { setShowLogin(false); setShowSignup(true); }} 
        />
      )}
      {showSignup && (
        <Signup 
          close={() => setShowSignup(false)} 
          openLogin={() => { setShowSignup(false); setShowLogin(true); }} 
        />
      )}

      {/* ================================
         ADDED: RED BLINKING ALERT SCREEN
      ================================= */}

      {explosiveAlert && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(255,0,0,0.9)",
            color: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
            animation: "blink 1s infinite"
          }}
        >
          <div
            style={{
              background: "#111",
              padding: "40px",
              borderRadius: "12px",
              textAlign: "center",
              maxWidth: "500px"
            }}
          >
            <h1>🚨 SECURITY ALERT 🚨</h1>

            <h2>Explosive Material Detected</h2>

            <p><b>Location:</b> {explosiveLocation}</p>

            <p>⚠ Suspicious explosive object detected in dustbin.</p>

            <p>🚓 Local police station has been alerted.</p>

            <p>🔔 Dustbin alarm activated.</p>

            <button
              onClick={() => setExplosiveAlert(false)}
              style={{
                marginTop: "20px",
                padding: "10px 20px",
                background: "red",
                color: "white",
                border: "none",
                cursor: "pointer"
              }}
            >
              Acknowledge Alert
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;