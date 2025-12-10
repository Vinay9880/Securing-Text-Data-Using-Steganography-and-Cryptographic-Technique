// frontend/src/GraphPage.js
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Sidebar from "./Sidebar";

function GraphPage() {
  const data = [
    { algorithm: "AES-256", security: 95 },
    { algorithm: "bcrypt", security: 90 },
    { algorithm: "SHA-256", security: 85 },
    { algorithm: "Bi-LSB Steganography", security: 80 },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flexGrow: 1, padding: "2rem" }}>
        <h2
          style={{
            color: "#000",
            marginBottom: "2rem",
            fontSize: "32px",
            fontWeight: "800",
          }}
        >
          📊 Algorithm Security Analysis
        </h2>

        <ResponsiveContainer width="100%" height={520}>
          <BarChart
            data={data}
            margin={{ top: 40, right: 40, left: 40, bottom: 50 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#555" />

            <XAxis
              dataKey="algorithm"
              interval={0}
              tick={{ fill: "#000", fontSize: 20, fontWeight: "800" }}
              height={80} // More space for clear straight text
            />

            <YAxis
              tick={{ fill: "#000", fontSize: 20, fontWeight: "800" }}
              label={{
                value: "Security Level",
                angle: -90,
                position: "insideLeft",
                fill: "#000",
                fontSize: 22,
                fontWeight: "900",
              }}
            />

            <Tooltip
              contentStyle={{
                fontSize: "18px",
                fontWeight: "700",
                padding: "10px",
              }}
            />

            <Legend wrapperStyle={{ fontSize: "20px", fontWeight: "800" }} />

            <Bar
              dataKey="security"
              fill="#000000"
              barSize={70}
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default GraphPage;
