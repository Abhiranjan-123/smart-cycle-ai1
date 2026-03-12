import React, { useMemo } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function Analytics({ bins }) {

  // Area waste calculation
  const areaData = useMemo(() => {
    const map = {};

    bins.forEach((bin) => {
      const area = bin.location.split("-")[0].trim();

      if (!map[area]) map[area] = 0;
      map[area] += bin.fill;
    });

    return Object.keys(map).map((key) => ({
      area: key,
      waste: map[key],
    }));
  }, [bins]);

  // Officer performance
  const officerData = useMemo(() => {
    const map = {};

    bins.forEach((bin) => {
      if (!map[bin.officer]) {
        map[bin.officer] = { bins: 0, cleaned: 0 };
      }

      map[bin.officer].bins++;

      if (bin.fill < 30) {
        map[bin.officer].cleaned++;
      }
    });

    return Object.keys(map).map((name) => ({
      officer: name,
      score: Math.round((map[name].cleaned / map[name].bins) * 100),
    }));
  }, [bins]);

  // Waste type distribution
  const wasteTypes = [
    { name: "Organic", value: 45 },
    { name: "Plastic", value: 25 },
    { name: "Metal", value: 15 },
    { name: "Hazardous", value: 15 },
  ];

  const COLORS = ["#4CAF50", "#2196F3", "#FFC107", "#FF4444"];

  return (
    <div className="analytics-container">

      <h1 className="analytics-title">Waste Analytics Dashboard</h1>

      <div className="analytics-grid">

        {/* Area Waste Chart */}
        <div className="chart-card">
          <h3>Waste Production by Area</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={areaData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="area" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="waste" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>

        </div>

        {/* Waste Type Chart */}
        <div className="chart-card">
          <h3>Waste Type Distribution</h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={wasteTypes}
                dataKey="value"
                outerRadius={100}
                label
              >
                {wasteTypes.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

        </div>

        {/* Officer Performance */}
        <div className="chart-card">
          <h3>Officer Performance</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={officerData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="officer" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="score" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>

        </div>

        {/* Hazardous Waste */}
        <div className="chart-card">
          <h3>Hazardous Waste Alert Areas</h3>

          <ul className="hazard-list">
            <li>⚠️ Ward 3 - Hospital Road</li>
            <li>⚠️ Ward 6 - Industrial Zone</li>
            <li>⚠️ Ward 8 - Chemical Factory Area</li>
          </ul>

        </div>

      </div>
    </div>
  );
}

export default Analytics;