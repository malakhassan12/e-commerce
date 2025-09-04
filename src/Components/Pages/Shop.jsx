import { useContext, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { update } from "../../managment/ProductManag";
import productcontext from "../../Contexts/ProductContext";
import { Link } from "react-router-dom";
// ============================ MUI ====================================
import * as React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import ButtonGroup from "@mui/material/ButtonGroup";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import Typography from "@mui/material/Typography";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import ButtonCart from "../../Components/Buttons/ButtonCart";
import ButtonWishList from "../../Components/Buttons/ButtonWishList";

/*
App
default-application_10937276
X-RapidAPI-Key
a84885f7c0mshe18eab97f61230ap1bb4b9jsnbeaf028e6112
Request URL
rapidapi.com

*/
export default function Shop() {
  const Products = useContext(productcontext);
  const Dispatch = useDispatch();

  const [selectType, setSelectType] = useState("All Products");
  const [myPro, setMyPro] = useState(Products || []);

  useEffect(() => {
    let filtered = [];

    if (selectType === "All Products") {
      filtered = Products;
    } else if (selectType === "low to high") {
      filtered = [...Products].sort(
        (a, b) => parseFloat(a.price.slice(1)) - parseFloat(b.price.slice(1))
      );
    } else if (selectType === "high to low") {
      filtered = [...Products].sort(
        (a, b) => parseFloat(b.price.slice(1)) - parseFloat(a.price.slice(1))
      );
    } else {
      filtered = Products.filter((ele) => ele.type === selectType);
    }

    setMyPro(filtered);
  }, [selectType, Products]);

  const handleChange = (event) => {
    setSelectType(event.target.value);
  };

  return (
    <Box
      sx={{
        mt: 8,
        minHeight: "100vh",
        py: 4,
        textTransform: "capitalize",
        backgroundColor: "#fafafa", // خلفية خفيفة
      }}
    >
      <Container>
        {/* العنوان */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            mb: 3,
            color: "#2c3e50",
            fontFamily: "Poppins, sans-serif",
          }}
        >
          Products
        </Typography>

        {/* الفلترة */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <p
            style={{
              fontSize: "16px",
              color: "#7f8c8d",
              fontFamily: "Roboto, sans-serif",
            }}
          >
            Showing {myPro.length} from all
          </p>
          <FormControl fullWidth sx={{ maxWidth: 250 }}>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={selectType}
              onChange={handleChange}
              sx={{
                fontFamily: "Roboto, sans-serif",
                fontSize: "14px",
                color: "#2c3e50",
              }}
            >
              <MenuItem value="All Products">All Products</MenuItem>
              <MenuItem value="new">New Products</MenuItem>
              <MenuItem value="sale">Sale</MenuItem>
              <MenuItem value="best_seller">Best Seller</MenuItem>
              <MenuItem value="low to high">Price : low to high</MenuItem>
              <MenuItem value="high to low">Price : high to low</MenuItem>
            </Select>
          </FormControl>
        </div>

        {/* المنتجات */}
        <Grid container spacing={2}>
          {myPro.map((ele) => {
            return (
              <Grid
                size={{ xs: 12, md: 3, sm: 4 }}
                key={ele.id}
                onClick={() => {
                  Dispatch(update(ele));
                }}
                className="product-item"
                sx={{ position: "relative" }}
              >
                <Link to="/ProductDetails">
                  <div
                    style={{ position: "relative" }}
                    className="image-container"
                  >
                    <img
                      src={ele.img1}
                      style={{ width: "100%", transition: "0.3s" }}
                      className="default-img"
                    />
                    <img
                      src={ele.img2}
                      style={{ width: "100%", transition: "0.3s" }}
                      className="hover-img"
                    />
                    <div
                      style={{
                        position: "absolute",
                        backgroundColor:
                          ele.type === "sale"
                            ? "#e74c3c"
                            : ele.type === "best_seller"
                            ? "#2980b9"
                            : "#27ae60",
                        color: "white",
                        top: "10px",
                        right: "10px",
                        padding: "4px 10px",
                        borderRadius: "8px",
                        fontSize: "12px",
                        fontFamily: "Roboto, sans-serif",
                        fontWeight: "500",
                        textTransform: "uppercase",
                      }}
                    >
                      {ele.type}
                    </div>
                  </div>
                </Link>
                <div className="wish-cart">
                  <ButtonCart product={ele} />
                  <ButtonWishList product={ele} />
                </div>
                {/* السعر */}
                <p
                  style={{
                    fontSize: "16px",
                    fontWeight: "bold",
                    color: "#34495e",
                    margin: "8px 0 4px 0",
                    fontFamily: "Poppins, sans-serif",
                  }}
                >
                  {ele.price}
                </p>

                {/* اسم المنتج */}
                <h6
                  style={{
                    fontSize: "14px",
                    color: "#7f8c8d",
                    margin: 0,
                    fontFamily: "Roboto, sans-serif",
                  }}
                >
                  {ele.name}
                </h6>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
