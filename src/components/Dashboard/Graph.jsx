import React from "react";
import { Bar } from "react-chartjs-2";
import dayjs from "dayjs";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
  Filler,
} from "chart.js";

ChartJS.register(
  BarElement,
  Tooltip,
  CategoryScale,
  LinearScale,
  Legend,
  Filler
);

const Graph = ({ graphData }) => {
  // Format x-axis labels as "MMM DD" (e.g., "Jul 25")
  const labels =
    graphData && graphData.length > 0
      ? graphData.map((item) => dayjs(item.clickDate).format("DD MMM YYYY"))
      : ["", "", "", "", "", "", ""];

  // Click counts for each date
  const userPerDay = graphData?.map((item) => item.count) || [];

  const data = {
    labels, // Use the formatted dates here
    datasets: [
      {
        label: "Total Clicks",
        data: graphData && graphData.length > 0
          ? userPerDay
          : [1, 2, 3, 4, 5, 6, 7],
        backgroundColor:
          graphData && graphData.length > 0
            ? "#3b82f6"
            : "rgba(54, 162, 235, 0.1)",
        borderColor: "#1D2327",
        barThickness: 20,
        categoryPercentage: 1,
        barPercentage: 0.8,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: { display: true },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function (value) {
            return Number.isInteger(value) ? value : null;
          },
        },
        title: {
          display: true,
          text: "Number Of Clicks",
          font: { size: 16, weight: "bold" },
        },
      },
      x: {
        title: {
          display: true,
          text: "Date",
          font: { size: 16, weight: "bold" },
        },
      },
    },
  };

  console.log("Graph Data:", graphData);

  return <Bar className="w-full" data={data} options={options} />;
};

export default Graph;
