"use client";

import React, { useEffect, useState } from "react";

interface StatRecord {
  timestamp: string;
  totalQueries: number;
  queriesPerSecond: number;
  databasesPerSecond: number;
  successRate: number;
  threadsShutdown: number;
}

const StatsTable: React.FC = () => {
  const [stats, setStats] = useState<StatRecord[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/stats");
        const data: StatRecord[] = await response.json();
        
        // Append new records while keeping existing ones
        setStats((prevStats) => {
          if (JSON.stringify(prevStats) !== JSON.stringify(data)) {
            return data; // Update only if data has changed
          }
          return prevStats;
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    // Fetch initially
    fetchStats();

    // Poll every 5 seconds
    const interval = setInterval(fetchStats, 5000);

    return () => clearInterval(interval); // Cleanup when component unmounts
  }, []);

  return (
    <div className="table-container">
      <h1>Stats Table</h1>
      <table className="stats-table">
        <thead>
          <tr>
            <th>Timestamp</th>
            <th>Total Queries</th>
            <th>Queries Per Second</th>
            <th>Databases Per Second</th>
            <th>Success Rate (%)</th>
            <th>Threads Shutdown</th>
          </tr>
        </thead>
        <tbody>
          {stats.map((record) => (
            <tr key={record.timestamp}>
              <td>{record.timestamp}</td>
              <td>{record.totalQueries}</td>
              <td>{record.queriesPerSecond}</td>
              <td>{record.databasesPerSecond}</td>
              <td>{record.successRate}</td>
              <td>{record.threadsShutdown}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StatsTable;
