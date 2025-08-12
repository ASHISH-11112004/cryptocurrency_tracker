import { Typography } from "@mui/material";
import Carousel from "./Carousel";

const bannerStyle = {
  backgroundImage: "url(./banner2.jpg)",
  backgroundSize: "cover",
  backgroundPosition: "center",
  height: 400,
  display: "flex",
  flexDirection: "column",
  paddingTop: 25,
  justifyContent: "space-around",
  textAlign: "center",
  color: "white",
};

const Banner = () => {
    return <div style={bannerStyle}>
        <div>
            <Typography style={{ fontSize: 40, fontWeight: "bold", marginBottom: 15 }}>
                Crypto Hunter
            </Typography>
            <Typography>
                Get All The Info Regarding Your Favourite Crypto Currency
            </Typography>
        </div>
        <Carousel />
  </div>;
};

export default Banner;
