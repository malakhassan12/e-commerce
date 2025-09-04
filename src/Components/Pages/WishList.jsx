import { useSelector, useDispatch } from "react-redux";
import { remove } from "../../managment/WishListManag";
import { addition } from "../../managment/CartManag";
import { useState } from "react";
// ================================ MUI ========================================
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export default function WishList() {
  const resultWishList = useSelector((state) => state.storeWishList.WishList);
  const cart = useSelector((state) => state.storeCart.Cart);
  const Dispatch = useDispatch();

  const [open, setOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState("");
  const [severity, setSeverity] = useState("success");

  const handleClick = (item) => {
    let isExist = cart.find((ele) => ele.id === item.id);

    if (!isExist) {
      Dispatch(
        addition({
          id: item.id,
          name: item.name,
          img1: item.img1,
          img2: item.img2,
          price: item.price,
          count: 1,
        })
      );
      setSnackMsg(`${item.name} added to cart!`);
      setSeverity("success");
    } else {
      setSnackMsg(`${item.name} is already in cart!`);
      setSeverity("warning");
    }
    setOpen(true);
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") return;
    setOpen(false);
  };
  return (
    <Box sx={{ mt: 8, minHeight: "100vh" }}>
      <Snackbar open={open} autoHideDuration={3000} onClose={handleClose}>
        <Alert
          onClose={handleClose}
          severity={severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackMsg}
        </Alert>
      </Snackbar>
      {resultWishList.length == 0 ? (
        <Container>
          <h2 style={{ textAlign: "center", padding: "1rem" }}>
            Wish List is Empty
          </h2>
        </Container>
      ) : (
        <Container sx={{ padding: "2rem" }}>
          <Grid container spacing={3}>
            <Grid
              item
              size={12}
              sx={{ textAlign: "center", textTransform: "capitalize" }}
            >
              <h2>-- Wish List --</h2>
            </Grid>

            {resultWishList.map((item) => (
              <Grid
                item
                size={{
                  xs: 12,
                  sm: 6,
                  md: 3,
                }}
                key={item.id}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  padding: "1rem",
                  backgroundColor: "#fafafa",
                  height: "100%",
                }}
              >
                {/* صورة المنتج */}
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <img
                    src={item.img1}
                    alt={item.name}
                    style={{
                      width: "80%",
                      height: "auto",
                      objectFit: "contain",
                    }}
                  />
                </Box>

                {/* اسم وسعر */}
                <p style={{ fontWeight: "bold", margin: "0.5rem 0" }}>
                  {item.name}
                </p>
                <p style={{ margin: "0.5rem 0", color: "#555" }}>
                  {item.price}
                </p>

                {/* الأزرار */}
                <Grid container spacing={1} sx={{ mt: "auto" }}>
                  <Grid item xs={6}>
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{
                        bgcolor: "black",
                        fontSize: "0.75rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                      onClick={() => handleClick(item)}
                    >
                      <ShoppingCartIcon fontSize="small" />
                      Add
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{
                        bgcolor: "black",
                        fontSize: "0.75rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                      onClick={() => Dispatch(remove(item.id))}
                    >
                      <DeleteIcon fontSize="small" />
                      Remove
                    </Button>
                  </Grid>
                </Grid>
              </Grid>
            ))}
          </Grid>
        </Container>
      )}
    </Box>
  );
}
