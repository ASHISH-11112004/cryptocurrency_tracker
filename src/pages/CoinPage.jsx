import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { CryptoState } from "../CryptoContext";
import Coininfo from "../components/Coininfo";
import {
  Container,
  Typography,
  Box,
  CircularProgress,
  Paper,
} from "@mui/material";
import { SingleCoin } from "../config/api";

const CoinPage = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState();
  const [loading, setLoading] = useState(true);
  const { currency, symbol } = CryptoState();

  const fetchCoin = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(SingleCoin(id));
      setCoin(data);
    } catch (error) {
      console.error("Error fetching coin data:", error);
    }
    setLoading(false);
  }, [id]);

  useEffect(() => {
    fetchCoin();
  }, [fetchCoin]);

  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        gap: 3,
        mt: 4,
        minHeight: "80vh",
      }}
    >
      {/* Left Panel - Coin Details */}
      <Paper
        elevation={4}
        sx={{
          width: { xs: "100%", md: "30%" },
          p: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "#1e1e1e",
          borderRadius: 3,
        }}
      >
        {loading ? (
          <CircularProgress style={{ color: "gold", marginTop: 60 }} />
        ) : coin ? (
          <>
            <img
              src={coin.image.large}
              alt={coin.name}
              style={{
                marginBottom: 20,
                maxWidth: "100%",
                borderRadius: "50%",
              }}
            />
            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                mb: 2,
                fontFamily: "Montserrat",
                color: "gold",
                textAlign: "center",
              }}
            >
              {coin.name}
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                mb: 3,
                fontFamily: "Montserrat",
                color: "#ccc",
                textAlign: "center",
              }}
            >
              {coin.description?.en?.split(". ")[0]}
            </Typography>
            <Box sx={{ width: "100%", mt: 1 }}>
              <Typography
                variant="body1"
                sx={{ color: "gold", fontWeight: "bold", mb: 1 }}
              >
                Rank:{" "}
                <span style={{ color: "white", fontWeight: "normal" }}>
                  {coin.market_cap_rank}
                </span>
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "gold", fontWeight: "bold", mb: 1 }}
              >
                Current Price:{" "}
                <span style={{ color: "white", fontWeight: "normal" }}>
                  {symbol}{" "}
                  {coin.market_data.current_price[
                    currency.toLowerCase()
                  ].toLocaleString()}
                </span>
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "gold", fontWeight: "bold" }}
              >
                Market Cap:{" "}
                <span style={{ color: "white", fontWeight: "normal" }}>
                  {symbol}{" "}
                  {coin.market_data.market_cap[
                    currency.toLowerCase()
                  ].toLocaleString()}
                </span>
              </Typography>
            </Box>
          </>
        ) : null}
      </Paper>

      {/* Right Panel - Chart */}
      <Box
        sx={{
          flex: 1,
          width: { xs: "100%", md: "70%" },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {loading ? (
          <CircularProgress style={{ color: "gold" }} />
        ) : coin ? (
          <Coininfo coin={coin} />
        ) : null}
      </Box>
    </Container>
  );
};

export default CoinPage;
