import { Link, useLocation, useNavigate } from "react-router-dom";
import { UseSelector, useDispatch, useSelector } from "react-redux";
import {resettion}  from "../../managment/CartManag"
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
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
// ============================ BootStrap =====================================
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import { FloatingLabel } from "react-bootstrap";
import Demo from "./Location";
import { useState } from "react";

export default function CheckOut() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const Total = params.get("Total");
  const Cart = useSelector((state) => state.storeCart.Cart);
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [selected, setSelected] = useState(null); // هتخزن أي زرار متضغط
  const Dispatch = useDispatch();
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (event, reason) => {
    Dispatch(resettion())
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };
  return (
    <Box sx={{ mt: 8, minHeight: "100vh", py: 4, textTransform: "capitalize" }}>
      <Container>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 7 }}>
            {/* Contact Section */}

            <Box sx={{ mb: 4 }}>
              <h4 style={{ fontWeight: "bold", marginBottom: "1rem" }}>
                Contact
              </h4>
              <TextField
                fullWidth
                label="Email or Mobile Phone number"
                variant="outlined"
                sx={{ mb: 2 }}
              />
              <Form.Group>
                <Form.Check
                  type="checkbox"
                  label="Email me with news and offers"
                />
              </Form.Group>
            </Box>

            {/* Delivery Section */}
            <Box sx={{ mb: 4, width: "100%" }}>
              <h4 style={{ fontWeight: "bold", marginBottom: "1rem" }}>
                🚚 Delivery
              </h4>
              <Grid container spacing={2} sx={{ mb: 4 }}>
                <Grid item size={6}>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{
                      backgroundColor: selected === "ship" ? "green" : "black",
                      color: "white",
                    }}
                    onClick={() => {
                      setSelected("ship");
                      setShow(true);
                    }}
                  >
                    Ship
                  </Button>
                </Grid>

                <Grid item size={6}>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{
                      backgroundColor:
                        selected === "pickup" ? "green" : "black",
                      color: "white",
                    }}
                    onClick={() => {
                      setSelected("pickup");
                      setShow(false);
                    }}
                  >
                    Pickup in store
                  </Button>
                </Grid>
              </Grid>
            </Box>
            {show ? (
              <Box>
                <Demo />
              </Box>
            ) : (
              <></>
            )}

            {/* Address Section */}
            <Box sx={{}}>
              <h4 style={{ fontWeight: "bold", marginBottom: "1rem" }}>
                📍 Address
              </h4>
              <Box
                sx={{
                  bgcolor: "#fff",
                  borderRadius: 2,
                  boxShadow: 1,
                  mb: 4,
                  p: 2,
                }}
              >
                <Row className="g-3">
                  <Col md>
                    <FloatingLabel
                      controlId="floatingSelectGrid"
                      label="Country"
                    >
                      <Form.Select>
                        <option>Choose...</option>
                        <option value="1">USA</option>
                        <option value="2">UK</option>
                        <option value="3">Canada</option>
                      </Form.Select>
                    </FloatingLabel>
                  </Col>
                </Row>
                <Row className="g-3 mt-2">
                  <Col md>
                    <FloatingLabel label="First Name">
                      <Form.Control type="text" placeholder="John" />
                    </FloatingLabel>
                  </Col>
                  <Col md>
                    <FloatingLabel label="Last Name">
                      <Form.Control type="text" placeholder="Doe" />
                    </FloatingLabel>
                  </Col>
                </Row>
                <Row className="g-3 mt-2">
                  <Col md>
                    <FloatingLabel label="Street Address">
                      <Form.Control type="text" placeholder="1234 Main St" />
                    </FloatingLabel>
                  </Col>
                </Row>
                <Row className="g-3 mt-2">
                  <Col md>
                    <FloatingLabel label="City">
                      <Form.Control type="text" placeholder="City" />
                    </FloatingLabel>
                  </Col>
                  <Col md>
                    <FloatingLabel label="Postal Code">
                      <Form.Control type="text" placeholder="ZIP" />
                    </FloatingLabel>
                  </Col>
                </Row>
                <Form.Group className="mt-3">
                  <Form.Check
                    type="checkbox"
                    label="Save this address for next time"
                  />
                </Form.Group>
              </Box>
            </Box>

            {/* Payment Section */}
            <Box>
              <h4 style={{ fontWeight: "bold", marginBottom: "0.5rem" }}>
                💳 Payment
              </h4>

              <p style={{ color: "#666", fontSize: "0.9rem" }}>
                All transactions are secure and encrypted.
              </p>
              <Box
                sx={{
                  bgcolor: "#fff",
                  borderRadius: 2,
                  boxShadow: 1,
                  mb: 4,
                  p: 2,
                }}
              >
                <h6 style={{ marginTop: "1rem" }}>Credit Card</h6>
                <hr />
                <Row className="g-3">
                  <Col>
                    <Form.Control placeholder="Card Number" />
                  </Col>
                </Row>
                <Row className="g-3 mt-2">
                  <Col>
                    <Form.Control placeholder="MM/YY" />
                  </Col>
                  <Col>
                    <Form.Control placeholder="CVC" />
                  </Col>
                </Row>
                <Row className="g-3 mt-2">
                  <Col>
                    <Form.Control placeholder="Name on Card" />
                  </Col>
                </Row>
                <Form.Group className="mt-3">
                  <Form.Check
                    type="checkbox"
                    label="Save payment information"
                  />
                </Form.Group>
                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 3,
                    bgcolor: "black",
                    color: "white",
                    borderRadius: "8px",
                    py: 1.5,
                    fontSize: "1rem",
                  }}
                >
                  Pay Now
                </Button>
              </Box>
            </Box>
          </Grid>
          <Grid
            size={{ xs: 12, md: 5 }}
            sx={{
              p: 3,
            }}
          >
            <h3 style={{ fontWeight: 600, marginBottom: "16px" }}>
              Order Summary
            </h3>

            {Cart.map((ele, index) => (
              <React.Fragment key={index}>
                <Grid container spacing={1}>
                  <Grid size={{ xs: 4 }}>
                    <img
                      src={ele.img1}
                      style={{
                        width: "100%",
                        borderRadius: "8px",
                        border: "1px solid #eee",
                      }}
                      alt={ele.name}
                    />
                  </Grid>
                  <Grid size={{ xs: 5 }}>
                    <h6 style={{ margin: "0 0 4px 0" }}>{ele.name}</h6>
                    <p style={{ margin: 0, color: "#666" }}>Qty: {ele.count}</p>
                  </Grid>
                  <Grid size={{ xs: 3 }}>
                    <b style={{ color: "#000" }}>{ele.price}</b>
                  </Grid>
                </Grid>
                <hr />
              </React.Fragment>
            ))}

            {/* Totals Section */}
            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid size={6}>
                <p style={{ margin: 0 }}>Subtotal:</p>
              </Grid>
              <Grid size={6} sx={{ textAlign: "right" }}>
                ${Total}
              </Grid>

              <Grid size={6}>
                <p style={{ margin: 0 }}>Shipping:</p>
              </Grid>
              <Grid size={6} sx={{ textAlign: "right", color: "#999" }}>
                Enter address
              </Grid>

              <Grid size={6}>
                <p style={{ margin: 0 }}>Estimated Tax:</p>
              </Grid>
              <Grid size={6} sx={{ textAlign: "right" }}>
                $10.00
              </Grid>
            </Grid>

            <hr style={{ margin: "16px 0", borderColor: "#eee" }} />

            <Grid container spacing={2}>
              <Grid size={6}>
                <b>Total:</b>
              </Grid>
              <Grid size={6} sx={{ textAlign: "right", fontWeight: 600 }}>
                ${Total + 10}
              </Grid>
            </Grid>

            {/* Buttons */}
            <Button
              variant="contained"
              fullWidth
              sx={{
                bgcolor: "black",
                mt: 2,
                py: 1.2,
                fontSize: "0.9rem",
                borderRadius: "8px",
                "&:hover": { bgcolor: "#333" },
              }}
              onClick={handleClick}
            >
              Place Order
            </Button>
            <Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
              <Link to="/Home">
                <Alert
                  onClose={handleClose}
                  severity="success"
                  variant="filled"
                  sx={{ width: "100%" }}
                >
                  Order is placed Succssfully!
                </Alert>
              </Link>
            </Snackbar>

            <Button
              variant="outlined"
              fullWidth
              sx={{
                mt: 1.5,
                py: 1.2,
                fontSize: "0.9rem",
                borderRadius: "8px",
                borderColor: "black",
                color: "black",
                "&:hover": { bgcolor: "#f2f2f2", borderColor: "black" },
              }}
              onClick={() => navigate(-1)}
            >
              Back to Cart
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
