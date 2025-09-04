import { UseSelector, useDispatch, useSelector } from "react-redux";
import {
  addition,
  deletion,
  resettion,
  updateItemCount,
} from "../../managment/CartManag";
import { useState } from "react";

// ============================ MUI ====================================
import * as React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Count from "../Counts/Count";
import { Link } from "react-router-dom";

export default function Cart() {
  const cart = useSelector((state) => state.storeCart.Cart);
  const Dispatch = useDispatch();
  const total = cart.reduce((sum, item) => {
    return sum + item.count * parseFloat(item.price.slice(1));
  }, 0);

  function getTotal(c, p) {
    let price = parseFloat(p.slice(1));
    let res = c * price;

    return res;
  }
  return (
    <Box sx={{ mt: 8, minHeight: "100vh", py: 4 }}>
      {cart.length == 0 ? (
        <Container>
          <h2 style={{ textAlign: "center", padding: "1rem" }}>
            Cart is Empty
          </h2>
        </Container>
      ) : (
        <Container
          sx={{
            padding: "2rem",
          }}
        >
          <Grid container spacing={3}>
            <Grid size={12} sx={{ textAlign: "center", mb: 3 }}>
              <h2 style={{ fontWeight: "bold" }}>🛒 Your Cart</h2>
            </Grid>

            {/* Cart Items */}
            <Grid size={{ xs: 12, sm: 6, md: 8 }} container spacing={3}>
              {cart.map((ele) => {
                return (
                  <Grid
                    size={12}
                    container
                    spacing={2}
                    key={ele.id}
                    sx={{
                      borderRadius: 2,
                      boxShadow: 1,
                      p: 2,
                      alignItems: "center",
                    }}
                  >
                    {/* Product Image */}
                    <Grid size={{ xs: 12, md: 3, sm: 6 }}>
                      <img
                        style={{
                          width: "100%",
                          borderRadius: "8px",
                          objectFit: "cover",
                        }}
                        src={ele.img1}
                        alt={ele.name}
                      />
                    </Grid>

                    {/* Product Info */}
                    <Grid size={{ xs: 12, md: 6, sm: 6 }}>
                      <h5 style={{ marginBottom: "8px" }}>{ele.name}</h5>
                      <p style={{ margin: 0 }}>💲 Price: {ele.price}</p>
                      <p
                        style={{ margin: 0, fontWeight: "bold", color: "#444" }}
                      >
                        Total: {getTotal(ele.count, ele.price)}
                      </p>
                    </Grid>

                    {/* Count & Remove */}
                    <Grid
                      size={{ xs: 12, md: 3, sm: 12 }}
                      container
                      spacing={2}
                      alignItems="center"
                    >
                      <Grid size={12} container spacing={2}>
                        <Count
                          id={ele.id}
                          count={ele.count}
                          onChange={(id, newCount) =>
                            Dispatch(updateItemCount({ id, count: newCount }))
                          }
                        />
                      </Grid>
                      <Grid size={12}>
                        <Button
                          variant="contained"
                          fullWidth
                          sx={{
                            bgcolor: "black",
                            fontSize: {
                              md: "0.75rem",
                              xs: "1rem",
                              sm: "0.75rem",
                            },
                            borderRadius: "8px",
                          }}
                          onClick={() => {
                            Dispatch(deletion(ele.id));
                          }}
                        >
                          Remove
                        </Button>
                      </Grid>
                    </Grid>
                  </Grid>
                );
              })}
            </Grid>

            {/* Summary */}
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Box
                sx={{
                  bgcolor: "#fff",
                  borderRadius: 3,
                  boxShadow: 2,
                  p: 3,
                }}
              >
                <h3 style={{ fontWeight: "bold", marginBottom: "16px" }}>
                  📦 Cart Summary
                </h3>
                <hr style={{ margin: "10px 0" }} />
                <Grid container spacing={2}>
                  <Grid size={6}>
                    <p>Total Items</p>
                  </Grid>
                  <Grid size={6}>
                    <p style={{ fontWeight: "bold" }}>{cart.length}</p>
                  </Grid>
                </Grid>
                <Grid container spacing={2}>
                  <Grid size={6}>
                    <p>Total Price</p>
                  </Grid>
                  <Grid size={6}>
                    <p style={{ fontWeight: "bold", color: "#2e7d32" }}>
                      ${total}
                    </p>
                  </Grid>
                </Grid>
                <Link to={`/CheckOut?Total=${total}`}>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{
                      bgcolor: "black",
                      fontSize: { md: "0.75rem", xs: "1rem", sm: "0.75rem" },
                      borderRadius: "8px",
                      mt: 2,
                    }}
                  >
                    Proceed to checkout
                  </Button>
                </Link>
              </Box>
            </Grid>
          </Grid>
        </Container>
      )}
    </Box>
  );
}
