import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { CryptoState } from "../CryptoContext";
import { HistoricalChart } from "../config/api";
import { Box, Button, CircularProgress } from "@mui/material";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

const timeOptions = [
  { label: "24 Hours", value: 1 },
  { label: "30 Days", value: 30 },
  { label: "3 Months", value: 90 },
  { label: "1 Year", value: 365 },
];

const Coininfo = ({ coin }) => {
  const [historicaldata, setHistoricalData] = useState([]);
  const [days, setDays] = useState(1);
  const [loading, setLoading] = useState(false);
  const { currency } = CryptoState();

  const fetchHistoricData = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(
        HistoricalChart(coin.id, days, currency)
      );
      setHistoricalData(data.prices);
    } catch (error) {
      console.error("Error fetching historical data:", error);
    }
    setLoading(false);
  }, [coin.id, days, currency]);

  useEffect(() => {
    if (coin?.id) {
      const timeoutId = setTimeout(fetchHistoricData, 200); // debounce
      return () => clearTimeout(timeoutId);
    }
  }, [fetchHistoricData, coin]);

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        mt: 2,
      }}
    >
      {/* Time Range Buttons */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 2,
        }}
      >
        {timeOptions.map((option) => (
          <Button
            key={option.value}
            onClick={() => setDays(option.value)}
            variant={days === option.value ? "contained" : "outlined"}
            sx={{
              color: days === option.value ? "#000" : "gold",
              backgroundColor: days === option.value ? "gold" : "transparent",
              borderColor: "gold",
              fontWeight: "bold",
              transition: "0.3s",
              "&:hover": {
                backgroundColor:
                  days === option.value ? "#ffd700" : "rgba(255,215,0,0.1)",
              },
            }}
          >
            {option.label}
          </Button>
        ))}
      </Box>

      {/* Chart */}
      <Box
        sx={{
          width: "100%",
          maxWidth: 900,
          background: "#1a1a1a",
          p: 3,
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
            <CircularProgress style={{ color: "gold" }} />
          </Box>
        ) : (
          <Line
            data={{
              labels: historicaldata.map((entry) => {
                const date = new Date(entry[0]);
                return days === 1
                  ? date.toLocaleTimeString()
                  : date.toLocaleDateString();
              }),
              datasets: [
                {
                  data: historicaldata.map((entry) => entry[1]),
                  label: `Price (Past ${days} Days) in ${currency}`,
                  borderColor: "gold",
                  borderWidth: 2,
                  pointRadius: 0,
                  tension: 0.25,
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              scales: {
                x: { ticks: { color: "#ccc" } },
                y: { ticks: { color: "#ccc" } },
              },
            }}
          />
        )}
      </Box>
    </Box>
  );
};

export default Coininfo;
