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
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CallIcon from "@mui/icons-material/Call";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import Link from "@mui/material/Link";
import GoogleMapReact from "google-map-react";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import FloatingLabel from "react-bootstrap/FloatingLabel";

const AnyReactComponent = ({ text }) => <div>{text}</div>;

export default function Contact() {
  const defaultProps = {
    center: {
      lat: 10.99835602,
      lng: 77.01502627,
    },
    zoom: 11,
  };
  return (
    <Box
      sx={{
        mt: 8,
        minHeight: "100vh",
        textTransform: "capitalize",
        textAlign: "center",
        fontFamily: "'Poppins', sans-serif",
        color: "#333",
        background: "linear-gradient(to bottom, #fafafa, #f4f4f9)",
        p: 4,
      }}
    >
      <Container sx={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        <div>
          <Typography
            variant="h4"
            sx={{ fontWeight: "bold", color: "black", mb: 1 }}
          >
            Keep in touch with us
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#555", fontSize: "1.1rem" }}
          >
            Be the first to know about newscare cheffers, and expert beauty tips
            for rodarsk
          </Typography>
        </div>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <LocationOnIcon sx={{ fontSize: 40, color: "#d81b60" }} />
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", color: "#d81b60", mt: 1 }}
            >
              Address
            </Typography>
            <Typography variant="body2" sx={{ color: "#444" }}>
              Ronom IT Solutions 2nd Floor, Siddharth Comp
            </Typography>
            <Typography variant="body2" sx={{ color: "#444" }}>
              Allopurn Vadodors Gujarat-290007
            </Typography>
            <Link
              href="#"
              sx={{
                color: "#1976d2",
                fontWeight: 600,
                textDecoration: "none",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              Get Direction
            </Link>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <CallIcon sx={{ fontSize: 40, color: "#388e3c" }} />
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", color: "#388e3c", mt: 1 }}
            >
              Contact
            </Typography>
            <Typography variant="body2" sx={{ color: "#444" }}>
              <b>Mobile:</b> 987654320
            </Typography>
            <Typography variant="body2" sx={{ color: "#444" }}>
              <b>Hotline:</b> 18001234567
            </Typography>
            <Typography variant="body2" sx={{ color: "#444" }}>
              <b>E-mail:</b> supportprenamtechin
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <AccessTimeIcon sx={{ fontSize: 40, color: "#f57c00" }} />
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", color: "#f57c00", mt: 1 }}
            >
              Hour of operation
            </Typography>
            <Typography variant="body2" sx={{ color: "#444" }}>
              <b>Mon-Fri:</b> 08:30 - 20:00
            </Typography>
            <Typography variant="body2" sx={{ color: "#444" }}>
              <b>Sat & Sun:</b> 09:30 - 21:30
            </Typography>
          </Grid>
        </Grid>

        <div
          style={{
            height: "60vh",
            width: "100%",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          }}
        >
          <GoogleMapReact
            bootstrapURLKeys={{ key: "" }}
            defaultCenter={defaultProps.center}
            defaultZoom={defaultProps.zoom}
          >
            <AnyReactComponent
              lat={59.955413}
              lng={30.337844}
              text="My Marker"
            />
          </GoogleMapReact>
        </div>

        <Container sx={{ mt: 4 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: "bold", color: "black", mb: 2 }}
          >
            Send a message
          </Typography>
          <Form>
            <Row className="g-2">
              <Col xs={12} md={6}>
                <Form.Control placeholder="First name" />
              </Col>
              <Col xs={12} md={6}>
                <Form.Control placeholder="Last name" />
              </Col>
              <Col>
                <FloatingLabel controlId="floatingTextarea2" label="Comments">
                  <Form.Control
                    as="textarea"
                    placeholder="Leave a comment here"
                    style={{ height: "100px" }}
                  />
                </FloatingLabel>
              </Col>
            </Row>

            <Button
              variant="contained"
              sx={{
                mt: 2,
                bgcolor: "black",
                color: "#fff",
                fontWeight: "bold",
                borderRadius: "8px",
                px: 3,
                fontSize: { md: "0.9rem", xs: "1rem" },
                transition: "0.3s",
                "&:hover": {
                  bgcolor: "#eee",
                  color: "black",
                },
              }}
              type="submit"
            >
              Submit
            </Button>
          </Form>
        </Container>
      </Container>
    </Box>
  );
}
