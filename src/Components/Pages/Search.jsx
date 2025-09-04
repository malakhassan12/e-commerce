import * as React from "react";
import { useContext } from "react";
import productcontext from "../../Contexts/ProductContext";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import SearchIcon from "@mui/icons-material/Search";
import { useState } from "react";
import Grid from "@mui/material/Grid";
import { useDispatch, useSelector } from "react-redux";
import { update } from "../../managment/ProductManag";
import { useEffect } from "react";
import { Link } from "react-router-dom";
export default function Search() {
  const Products = useContext(productcontext);
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");

  const Dispatch = useDispatch();

  useEffect(() => {
    if (input != "") {
      const filtered = Products.filter((item) =>
        item.name.toLowerCase().includes(input.toLowerCase())
      );
      setData(filtered);
    }
  }, [input, Products]);

  return (
    <Box sx={{ mt: 8, minHeight: "100vh" }}>
      <Container sx={{ padding: "1rem" }}>
        {/* Search Bar */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            mb: 3,
            p: 2,
            borderRadius: "16px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            background: "linear-gradient(135deg, #f9f9f9, #ffffff)",
          }}
        >
          <SearchIcon sx={{ color: "#6c63ff", fontSize: 28 }} />

          <TextField
            id="filled-basic"
            placeholder="Search for products..."
            variant="standard"
            fullWidth
            value={input}
            onChange={(e) => setInput(e.target.value)}
            InputProps={{
              disableUnderline: true,
              sx: {
                fontSize: "1rem",
                borderRadius: "12px",
                px: 2,
                py: 1,
                backgroundColor: "#f3f3f3",
                "&:hover": {
                  backgroundColor: "#ececec",
                },
                "&.Mui-focused": {
                  backgroundColor: "#fff",
                  boxShadow: "0 0 0 2px #6c63ff",
                },
              },
            }}
          />
        </Box>

        {/* Products */}
        <Grid
          container
          spacing={4}
          sx={{ justifyContent: "space-between", height: "100%" }}
        >
          {data.map((ele) => (
            <Grid
              size={{ xs: 12, sm: 4 }}
              key={ele.id}
              className="product-item"
              sx={{
                display: "grid",
                gap: "1rem",
                position: "relative",
              }}
              onClick={() => {
                Dispatch(update(ele));
              }}
            >
              <Link to="/ProductDetails">
                <div className="image-container">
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
                </div>
              </Link>

              <p>
                <b>{ele.price}</b>
              </p>
              <p>
                <b>{ele.name}</b>
              </p>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
