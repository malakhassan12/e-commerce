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

export default function Login() {
  const navigate = useNavigate();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passRegex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;

  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const [errorPass, setErrorPass] = useState("");
  const [errorEmail, setErrorEmail] = useState("");

  function TakeData() {
    axios
      .post("http://localhost:3000/login", {
        email: email,
        pass: pass,
      })
      .then((res) => {
        alert(res.data.message);
        localStorage.setItem(
          "UserData",
          JSON.stringify({
            fName: res.data.fName,
            sName: res.data.sName,
            email: email,
            pass: pass,
            phone: res.data.phone,
          })
        );
        navigate("/Home");
      })
      .catch((err) => {
        if (err.response) {
          if (err.response.data.type === "Email") {
            setErrorEmail("Email not found");
          } else if (err.response.data.type === "Pass") {
            setErrorPass("Wrong password");
          }
        } else {
          alert("Server error ❌");
        }
      });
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

  function ValidateData() {
    const isEmailValid = validateEmail(email, setErrorEmail, emailRegex);
    const isPassValid = validatePassword(pass, setErrorPass, passRegex);

    return isEmailValid && isPassValid;
  }

  function CheckData() {
    if (ValidateData()) {
      TakeData();
    }
  }

  return (
    <Box
      sx={{
        mt: 8,
        minHeight: "100vh",
        py: 4,
        backgroundImage: "url('assets/login-2.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Container
        maxWidth="sm"
        sx={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {" "}
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ top: "-100%", transformOrigin: "center center" }}
            animate={{ top: 0 }}
            transition={{ duration: 2 }}
            style={{
              position: "relative",
            }}
          >
            <Box
              sx={{
                backgroundColor: "rgba(255,255,255,0.3)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                padding: "2rem",
                borderRadius: "12px",
              }}
            >
              <Form>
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

                <Form.Group className="mb-3" controlId="formBasicPassword">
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
                <Form.Group className="mb-3" controlId="formBasicCheckbox">
                  <Form.Check type="checkbox" label="Check me out" />
                </Form.Group>
                <Button
                  variant="contained"
                  sx={{ bgcolor: "black" }}
                  onClick={CheckData}
                >
                  Login
                </Button>
              </Form>
              <Box sx={{ marginTop: "0.5rem" }}>
                <Typography variant="p">Don't have an account? </Typography>
                <Link to="/Signup">Signup</Link>
              </Box>
            </Box>
          </motion.div>
        </AnimatePresence>
      </Container>
    </Box>
  );
}
