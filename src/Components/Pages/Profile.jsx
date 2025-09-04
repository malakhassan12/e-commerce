// ============================ Components ==========================
import * as React from "react";
import { Link, Route, Routes, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
// ============================== Bootstrap ================================

import { Modal } from "react-bootstrap";
// ============================== MUI ================================
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import LogoutIcon from "@mui/icons-material/Logout";
import Avatar from "@mui/material/Avatar";
import VerifiedIcon from "@mui/icons-material/Verified";
import TextField from "@mui/material/TextField";

export default function Profile() {
  const navigate = useNavigate();

  const [UserData, setUserData] = useState({});
  const [fNameError, setFNameError] = useState("");
  const [sNameError, setSNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [passError, setErrorPass] = useState("");

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const passRegex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
  const phoneRegex = /^\+?[0-9]{10,15}$/;

  // ============================ Validation Functions ==========================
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
  useEffect(() => {
    const Data = JSON.parse(localStorage.getItem("UserData"));

    if (Data) {
      setUserData(Data);
    }
  }, []);
  const [image, setImage] = useState(null);

// لما يختار صورة
const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result); 
      localStorage.setItem("img", reader.result);
    };
    reader.readAsDataURL(file);
  }
};

useEffect(() => {
  const img = localStorage.getItem("img");
  if (img) {
    setImage(img);
  }
}, []);


  const handleSave = () => {
    const isValidFName = validateFirstName(UserData.fName || "", setFNameError);
    const isValidSName = validateSecondName(
      UserData.sName || "",
      setSNameError
    );
    const isValidPhone = validatePhone(
      UserData.phone || "",
      setPhoneError,
      phoneRegex
    );

    if (isValidFName && isValidSName && isValidPhone) {
      axios
        .post("http://localhost:3000/update", {
          firstName: UserData.fName,
          secondName: UserData.sName,
          email: UserData.email,
          phone: UserData.phone,
          pass: UserData.pass,
        })
        .then((res) => {
          localStorage.setItem("UserData", JSON.stringify(UserData));

          alert(res.data.message);
        })
        .catch((err) => {
          alert("Server error ❌");
        });
    }
  };

  const handleChangePass = () => {
    const isValidPass = validatePassword(
      UserData.pass || "",
      setErrorPass,
      passRegex
    );
    if (isValidPass) {
      axios
        .post("http://localhost:3000/update", {
          firstName: UserData.fName,
          secondName: UserData.sName,
          email: UserData.email,
          phone: UserData.phone,
          pass: UserData.pass,
        })
        .then((res) => {
          localStorage.setItem("UserData", JSON.stringify(UserData));

          alert(res.data.message);
        })
        .catch((err) => {
          alert("Server error ❌");
        });
    }
  };

  const handleChange = (e) => {
    setUserData({ ...UserData, [e.target.name]: e.target.value });
  };

  return (
    <>
      {Object.keys(UserData).length !== 0 ? (
        <Box
          sx={{ mt: 8, minHeight: "100vh", py: 4, backgroundColor: "#f5f5f5" }}
        >
          <Container>
            {/* Header */}
            <Grid container spacing={2} alignItems="center" mb={3}>
              <Grid size={{ sm: 8, xs: 12 }}>
                <h2>User Profile</h2>
                <Typography color="textSecondary">
                  Manage your details, view your tier status, and change your
                  password
                </Typography>
              </Grid>
              <Grid
                size={{ sm: 4, xs: 12 }}
                textAlign={{ xs: "center", md: "right" }}
                sx={{
                  display: "flex",
                  justifyContent: "end",
                  alignItems: "center",
                  height: "100%",
                }}
              >
                <Button
                  variant="contained"
                  color="error"
                  startIcon={<LogoutIcon />}
                  onClick={handleShow}
                >
                  Sign Out
                </Button>
                <Modal
                  show={show}
                  onHide={handleClose}
                  centered
                  backdrop="static"
                  keyboard={false}
                >
                  <Modal.Header
                    closeButton
                    style={{ backgroundColor: "#f8f9fa" }}
                  >
                    <Modal.Title style={{ fontWeight: "600", color: "#333" }}>
                      Confirm Sign Out
                    </Modal.Title>
                  </Modal.Header>

                  <Modal.Body
                    style={{
                      fontSize: "16px",
                      textAlign: "center",
                      padding: "25px",
                    }}
                  >
                    Are you sure you want to{" "}
                    <span style={{ fontWeight: "bold", color: "red" }}>
                      sign out
                    </span>
                    ?
                  </Modal.Body>

                  <Modal.Footer style={{ justifyContent: "center" }}>
                    <Button
                      variant="secondary"
                      onClick={handleClose}
                      style={{ borderRadius: "10px", padding: "8px 20px" }}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => {
                        localStorage.setItem("UserData", JSON.stringify({}));

                        navigate("/Login");
                      }}
                      style={{ borderRadius: "10px", padding: "8px 20px" }}
                    >
                      Yes, Sign Out
                    </Button>
                  </Modal.Footer>
                </Modal>
              </Grid>
            </Grid>

            {/* Profile Info */}
            <Grid container spacing={3} mb={4}>
              <Grid
                size={{ md: 4, xs: 12 }}
                display="flex"
                flexDirection="column"
                alignItems="center"
                textAlign="center"
                sx={{ height: "100%" }}
              >
                <Avatar
                  src={image}
                  alt="Profile"
                  sx={{ width: 120, height: 120, mb: 2 }}
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ marginBottom: "1rem" }}
                />
                <h3>
                  {UserData.fName} {UserData.sName}
                </h3>
                <Typography
                  color="success.main"
                  display="flex"
                  alignItems="center"
                  gap={0.5}
                >
                  <VerifiedIcon />
                  {UserData.phone}
                </Typography>
              </Grid>

              {/* General Info Form */}
              <Grid size={{ md: 8, xs: 12 }}>
                <Box
                  sx={{
                    p: 3,
                    bgcolor: "white",
                    borderRadius: 2,
                    boxShadow: 3,
                  }}
                >
                  <Typography variant="h6" mb={2}>
                    General Info
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ md: 4, xs: 12 }}>
                      <TextField
                        fullWidth
                        label="First Name"
                        variant="outlined"
                        name="fName"
                        value={UserData.fName || ""}
                        onChange={handleChange}
                        error={!!fNameError}
                        helperText={fNameError}
                      />
                    </Grid>
                    <Grid size={{ md: 4, xs: 12 }}>
                      <TextField
                        fullWidth
                        label="Second Name"
                        variant="outlined"
                        name="sName"
                        value={UserData.sName || ""}
                        onChange={handleChange}
                        error={!!sNameError}
                        helperText={sNameError}
                      />
                    </Grid>
                    <Grid size={{ md: 4, xs: 12 }}>
                      <TextField
                        fullWidth
                        label="Phone Number"
                        variant="outlined"
                        name="phone"
                        value={UserData.phone || ""}
                        onChange={handleChange}
                        error={!!phoneError}
                        helperText={phoneError}
                      />
                    </Grid>
                    <Grid sx={{ justifyContent: "center" }} alignItems="center">
                      <Button
                        variant="contained"
                        sx={{ bgcolor: "black" }}
                        fullWidth
                        onClick={handleSave}
                      >
                        Save
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Grid>

            {/* Security Section */}
            <Box
              sx={{
                p: 3,
                bgcolor: "white",
                borderRadius: 2,
                boxShadow: 3,
              }}
            >
              <Typography variant="h6" mb={2}>
                Security
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ md: 4, xs: 12 }}>
                  <TextField
                    fullWidth
                    label="Email"
                    variant="outlined"
                    value={UserData.email || ""}
                    type="email"
                  />
                </Grid>
                <Grid size={{ md: 4, xs: 12 }}>
                  <TextField
                    fullWidth
                    label="Password"
                    variant="outlined"
                    name="pass"
                    value={UserData.pass || ""}
                    type="password"
                    onChange={handleChange}
                    error={!!passError}
                    helperText={passError}
                  />
                </Grid>
                <Grid alignItems="center">
                  <Button
                    variant="contained"
                    sx={{ bgcolor: "black" }}
                    fullWidth
                    onClick={handleChangePass}
                  >
                    Change Pass
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Container>
        </Box>
      ) : (
        <Box
          sx={{ mt: 8, minHeight: "100vh", py: 4, backgroundColor: "#f5f5f5" }}
        >
          <Container>
            <h1
              style={{ textAlign: "center", marginTop: "20px", color: "gray" }}
            >
              Not Exist Data
            </h1>
          </Container>
        </Box>
      )}
    </>
  );
}
