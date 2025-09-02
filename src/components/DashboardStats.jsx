import React from "react";
import { Line, Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

const Dashboard = () => {
  const lineData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Check-ins",
        borderColor: "#3b82f6",
        backgroundColor: "#3b82f6",
        data: [95, 92, 90, 93, 88, 40, 38],
      },
      {
        label: "Check-outs",
        borderColor: "#f97316",
        backgroundColor: "#f97316",
        data: [93, 91, 89, 91, 86, 38, 37],
      },
    ],
  };

  const doughnutData = {
    labels: ["Engineering", "Marketing", "HR", "Finance", "Operations", "Sales"],
    datasets: [
      {
        data: [40, 15, 10, 12, 13, 10],
        backgroundColor: ["#3b82f6", "#f97316", "#a855f7", "#22c55e", "#14b8a6", "#ef4444"],
      },
    ],
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* Cards */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="bg-white shadow rounded-lg p-4">
          <p className="text-gray-500">Total Employees</p>
          <h2 className="text-3xl font-bold">124</h2>
          <p className="text-green-600 text-sm">+12 from last month</p>
        </div>
        <div className="bg-white shadow rounded-lg p-4">
          <p className="text-gray-500">Present Today</p>
          <h2 className="text-3xl font-bold">98</h2>
          <p className="text-gray-500 text-sm">79% attendance rate</p>
        </div>
        <div className="bg-white shadow rounded-lg p-4">
          <p className="text-gray-500">On Leave</p>
          <h2 className="text-3xl font-bold">8</h2>
          <p className="text-gray-500 text-sm">6% of workforce</p>
        </div>
        <div className="bg-white shadow rounded-lg p-4">
          <p className="text-gray-500">Active Projects</p>
          <h2 className="text-3xl font-bold">16</h2>
          <p className="text-orange-500 text-sm">3 due this week</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="font-semibold mb-2">Weekly Activity</h2>
          <Line data={lineData} />
        </div>
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="font-semibold mb-2">Department Distribution</h2>
          <Doughnut data={doughnutData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
