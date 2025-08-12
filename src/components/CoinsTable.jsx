import React, { useState, useEffect } from "react";
import axios from "axios";
import { CoinList, SearchCoins } from "../config/api";
import { CryptoState } from "../CryptoContext";
import {
  Container,
  createTheme,
  LinearProgress,
  TableBody,
  TableContainer,
  TextField,
  ThemeProvider,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  Pagination,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const CoinsTable = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const { currency } = CryptoState();
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  const fetchCoins = async () => {
    setLoading(true);
    let data;
    if (search.trim() === "") {
      const res = await axios.get(CoinList(currency));
      data = res.data;
    } else {
      const res = await axios.get(SearchCoins(search));
      // Search API returns coins in res.data.coins
      // We need to map it to match the same structure as CoinList API
      data = res.data.coins.map((coin) => ({
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol,
        image: coin.large,
        current_price: null, // Not available in search API
        market_cap: null,
        price_change_percentage_24h: null,
      }));
    }
    setCoins(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchCoins();
    // eslint-disable-next-line
  }, [currency, search]);

  const darkTheme = createTheme({
    palette: {
      mode: "dark",
      primary: { main: "#fff" },
    },
  });

  return (
    <ThemeProvider theme={darkTheme}>
      <Container style={{ textAlign: "center" }}>
        <Typography
          variant="h4"
          style={{ margin: 18, fontFamily: "Montserrat" }}
        >
          Cryptocurrency Prices by Market Cap
        </Typography>
        <TextField
          label="Search for a crypto currency.."
          variant="outlined"
          style={{ marginBottom: 20, width: "100%" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <TableContainer>
          {loading ? (
            <LinearProgress style={{ backgroundColor: "gold" }} />
          ) : (
            <Table>
              <TableHead style={{ backgroundColor: "#222" }}>
                <TableRow>
                  {["Coin", "Price", "24h Change", "Market Cap"].map((head) => (
                    <TableCell
                      key={head}
                      align={head === "Coin" ? "left" : "right"}
                      style={{
                        color: "gold",
                        fontWeight: "700",
                        fontFamily: "Montserrat",
                      }}
                    >
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {coins
                  .slice((page - 1) * 10, (page - 1) * 10 + 10)
                  .map((row) => {
                    const profit = row.price_change_percentage_24h > 0;
                    return (
                      <TableRow
                        key={row.id}
                        hover
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/coins/${row.id}`)}
                      >
                        <TableCell
                          component="th"
                          scope="row"
                          style={{ display: "flex", gap: 15 }}
                        >
                          <img
                            src={row.image}
                            alt={row.name}
                            height="50"
                            style={{ marginBottom: 10 }}
                          />
                          <div
                            style={{ display: "flex", flexDirection: "column" }}
                          >
                            <span
                              style={{
                                textTransform: "uppercase",
                                fontSize: 22,
                              }}
                            >
                              {row.symbol}
                            </span>
                            <span style={{ color: "darkgrey" }}>
                              {row.name}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell align="right">
                          {row.current_price
                            ? new Intl.NumberFormat("en-US", {
                                style: "currency",
                                currency,
                              }).format(row.current_price)
                            : "N/A"}
                        </TableCell>
                        <TableCell
                          align="right"
                          style={{
                            color: profit ? "rgb(14, 203, 129)" : "red",
                            fontWeight: 500,
                          }}
                        >
                          {row.price_change_percentage_24h !== null
                            ? `${
                                profit ? "+" : ""
                              }${row.price_change_percentage_24h.toFixed(2)}%`
                            : "N/A"}
                        </TableCell>
                        <TableCell align="right">
                          {row.market_cap
                            ? new Intl.NumberFormat("en-US", {
                                style: "currency",
                                currency,
                              }).format(row.market_cap)
                            : "N/A"}
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          )}
        </TableContainer>
        <Pagination
          style={{
            padding: 20,
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
          count={Math.ceil(coins.length / 10)}
          page={page}
          onChange={(e, value) => {
            setPage(value);
            window.scroll(0, 450);
          }}
          sx={{
            "& .MuiPaginationItem-root": { color: "gold", fontWeight: "bold" },
          }}
        />
      </Container>
    </ThemeProvider>
  );
};

export default CoinsTable;
