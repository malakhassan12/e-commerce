// ============================ Components ==========================
import * as React from "react";
import { Link, Route, Routes, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
// ============================== Bootstrap ================================
import { motion, AnimatePresence, delay } from "framer-motion";

import Form from "react-bootstrap/Form";

// ============================== MUI ================================
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default function Signup() {
  const navigate = useNavigate();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passRegex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
  const phoneRegex = /^01[0-9]{9}$/;

  const [fName, setFName] = useState("");
  const [sName, setSName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [phone, setPhone] = useState("");

  const [errorPass, setErrorPass] = useState("");
  const [errorEmail, setErrorEmail] = useState("");
  const [fNameError, setFNameError] = useState("");
  const [sNameError, setSNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const [open, setOpen] = useState(false);

  function handleClick() {
    setOpen(true);
  }

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };

  function SendData() {
    axios
      .post("http://localhost:3000/signup", {
        firstName: fName,
        secondName: sName,
        email: email,
        pass: pass,
        phone: phone,
      })
      .then((res) => {
        alert(res.data.message);
        handleClick();
        setTimeout(() => {
          navigate("/Login");
        }, 3000);
      })
      .catch((err) => {
        console.error(err);
        setErrorEmail("Email is already registered");
      });
  }

  function validateFirstName(fName, setFNameError) {
    if (fName.trim() === "") {
      setFNameError("First Name is empty !");
      return false;
    }
    setFNameError("");
    return true;
  }

  function validateSecondName(sName, setSNameError) {
    if (sName.trim() === "") {
      setSNameError("Second Name is empty !");
      return false;
    }
    setSNameError("");
    return true;
  }

  function validateEmail(email, setErrorEmail, emailRegex) {
    if (!emailRegex.test(email)) {
      setErrorEmail("Email is not valid");
      return false;
    }
    setErrorEmail("");
    return true;
  }

  function validatePassword(pass, setErrorPass, passRegex) {
    if (!passRegex.test(pass)) {
      setErrorPass(
        "Password must be at least 8 characters, contain 1 uppercase letter and 1 number"
      );
      return false;
    }
    setErrorPass("");
    return true;
  }

  function validatePhone(phone, setPhoneError, phoneRegex) {
    if (!phoneRegex.test(phone)) {
      setPhoneError("Phone number is not valid");
      return false;
    }
    setPhoneError("");
    return true;
  }

  function ValidateData() {
    const isFNameValid = validateFirstName(fName, setFNameError);
    const isSNameValid = validateSecondName(sName, setSNameError);
    const isEmailValid = validateEmail(email, setErrorEmail, emailRegex);
    const isPassValid = validatePassword(pass, setErrorPass, passRegex);
    const isPhoneValid = validatePhone(phone, setPhoneError, phoneRegex);

    return (
      isFNameValid &&
      isSNameValid &&
      isEmailValid &&
      isPassValid &&
      isPhoneValid
    );
  }

  function CheckData() {
    if (ValidateData()) {
      SendData();
    }
  }

  return (
    <Box sx={{ mt: 8, minHeight: "100vh", py: 4, backgroundColor: "#eee" }}>
      <Container>
        <Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
          <Alert
            onClose={handleClose}
            severity="success"
            variant="filled"
            sx={{ width: "100%" }}
          >
            Signup successfully !
          </Alert>
        </Snackbar>
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ top: "-100%", transformOrigin: "center center" }}
            animate={{ top: 0 }}
            transition={{ duration: 2 }}
            style={{
              position: "relative",
            }}
          >
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }} container spacing={2}>
                <Grid xs={12}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-start",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Box
                      component="img"
                      src="assets/skincare.png"
                      alt="logo"
                      sx={{
                        width: {
                          xs: "30px",
                          sm: "40px",
                          md: "50px",
                          lg: "60px",
                        }, // حسب الشاشة
                        height: "auto",
                      }}
                    />

                    <Box
                      component="h3"
                      sx={{
                        height: "auto",
                        margin: 0,
                      }}
                    >
                      BluShify
                    </Box>
                  </Box>
                </Grid>

                <Grid size={12} container spacing={2}>
                  <Grid size={12} sx={{ textAlign: "center" }}>
                    <h1>Create your account</h1>
                  </Grid>
                  <Grid size={12} sx={{ textAlign: "center" }}>
                    <p> let's get started with your 30 days free trail</p>
                  </Grid>
                  <Grid size={12} sx={{ textAlign: "start" }}>
                    <Form>
                      <Form.Group className="mb-3" controlId="formBasicFName">
                        <Form.Label>First Name</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter first name"
                          value={fName}
                          onChange={(e) => {
                            setFName(e.target.value);
                          }}
                        />
                        <div style={{ color: "red" }}>{fNameError}</div>
                      </Form.Group>
                      <Form.Group className="mb-3" controlId="formBasicSName">
                        <Form.Label>Second Name</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter second name"
                          value={sName}
                          onChange={(e) => {
                            setSName(e.target.value);
                          }}
                        />
                        <div style={{ color: "red" }}>{sNameError}</div>
                      </Form.Group>
                      <Form.Group className="mb-3" controlId="formBasicPhone">
                        <Form.Label>Phone Number</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter Phone number"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                          }}
                        />
                        <div style={{ color: "red" }}>{phoneError}</div>
                      </Form.Group>
                      <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control
                          type="email"
                          placeholder="Enter email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                          }}
                        />
                        <Form.Text className="text-muted">
                          We'll never share your email with anyone else.
                        </Form.Text>

                        <div style={{ color: "red" }}>{errorEmail}</div>
                      </Form.Group>

                      <Form.Group
                        className="mb-3"
                        controlId="formBasicPassword"
                      >
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                          type="password"
                          placeholder="Password"
                          value={pass}
                          onChange={(e) => {
                            setPass(e.target.value);
                          }}
                        />
                        <div style={{ color: "red" }}>{errorPass}</div>
                      </Form.Group>
                      <Form.Group
                        className="mb-3"
                        controlId="formBasicCheckbox"
                      >
                        <Form.Check type="checkbox" label="Check me out" />
                      </Form.Group>
                      <Button
                        variant="contained"
                        sx={{ bgcolor: "black" }}
                        onClick={CheckData}
                      >
                        Signup
                      </Button>
                    </Form>
                  </Grid>
                  <Grid size={12}>
                    <Typography variant="p">
                      Already have an account?{" "}
                    </Typography>
                    <Link to="/Login">login</Link>
                  </Grid>
                </Grid>
              </Grid>
              <Grid
                size={{ xs: 12, md: 6 }}
                sx={{
                  backgroundImage: "url('assets/signup.jpg')",
                  backgroundSize: "cover",
                  borderTopLeftRadius: "20%",
                  borderBottomRightRadius: "20%",
                }}
              ></Grid>
            </Grid>
          </motion.div>
        </AnimatePresence>
      </Container>
    </Box>
  );
}
