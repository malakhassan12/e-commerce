// ============================ MUI ====================================
import * as React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import ButtonGroup from "@mui/material/ButtonGroup";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
export default function Store() {
  return (
    <Box
      sx={{
        mt: 8,
        minHeight: "100vh",
        textTransform: "capitalize",
        fontFamily: "'Open Sans', sans-serif",
        color: "#333",
      }}
    >
      <Container sx={{ padding: "2rem" }}>
        <Grid container spacing={4}>
          <Grid size={12} sx={{ textAlign: "center" }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 600,
                color: "#2c3e50",
                fontFamily: "'Poppins', sans-serif",
                mb: 1,
              }}
            >
              Find a Store
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#666",
                lineHeight: 1.6,
              }}
            >
              We're talking about clean beauty gift sets, of course <br />
              and we've got a bouquet of beauties for yourself or someone you
              love.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <img
              src="/assets/store-01.webp"
              style={{
                width: "100%",
                borderRadius: "8px",
                marginBottom: "1rem",
              }}
              alt="New York Store"
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 600,
                color: "#2c3e50",
                fontFamily: "'Poppins', sans-serif",
                mb: 2,
              }}
            >
              New York Store
            </Typography>
            <Grid container spacing={2}>
              <Grid size={6}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 600,
                    color: "#2c3e50",
                    mb: 1,
                  }}
                >
                  Address
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#666",
                    mb: 2,
                    lineHeight: 1.6,
                  }}
                >
                  3245 Abbot Key BLVD <br />
                  PH Venice CAD
                </Typography>
                <Link
                  href="#"
                  sx={{
                    color: "#9c27b0",
                    fontWeight: 500,
                    textDecoration: "none",
                    "&:hover": {
                      textDecoration: "underline",
                    },
                  }}
                >
                  Get Direction
                </Link>
              </Grid>
              <Grid size={6}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 600,
                    color: "#2c3e50",
                    mb: 1,
                  }}
                >
                  Hour of operation
                </Typography>
                <Grid container spacing={2}>
                  <Grid size={6}>
                    <Typography variant="body2" sx={{ color: "#666" }}>
                      Mon-Fr
                    </Typography>
                  </Grid>
                  <Grid size={6}>
                    <Typography
                      variant="body2"
                      sx={{ color: "#666", fontWeight: 500 }}
                    >
                      08:30-20:00
                    </Typography>
                  </Grid>
                  <Grid size={6}>
                    <Typography variant="body2" sx={{ color: "#666" }}>
                      Sat & Sun
                    </Typography>
                  </Grid>
                  <Grid size={6}>
                    <Typography
                      variant="body2"
                      sx={{ color: "#666", fontWeight: 500 }}
                    >
                      09:30-21:30
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>
              <Grid size={6}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 600,
                    color: "#2c3e50",
                    mb: 1,
                  }}
                >
                  Contact
                </Typography>
                <Typography variant="body2" sx={{ color: "#666", mb: 1 }}>
                  Mobile <b style={{ color: "#2c3e50" }}>068 26589996</b>
                </Typography>
                <Typography variant="body2" sx={{ color: "#666", mb: 1 }}>
                  HotLine <b style={{ color: "#2c3e50" }}>1900 268</b>
                </Typography>
                <Typography variant="body2" sx={{ color: "#666" }}>
                  E-matholo@grocs.com
                </Typography>
              </Grid>
              <Grid size={6}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 600,
                    color: "#2c3e50",
                    mb: 1,
                  }}
                >
                  Social media
                </Typography>
                <Grid container spacing={2}>
                  <Grid size={3} container justifyContent="center">
                    <InstagramIcon sx={{ color: "#e1306c" }} />
                  </Grid>
                  <Grid size={3} container justifyContent="center">
                    <XIcon sx={{ color: "#000" }} />
                  </Grid>
                  <Grid size={3} container justifyContent="center">
                    <FacebookIcon sx={{ color: "#3b5998" }} />
                  </Grid>
                  <Grid size={3} container justifyContent="center">
                    <YouTubeIcon sx={{ color: "#ff0000" }} />
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 600,
                color: "#2c3e50",
                fontFamily: "'Poppins', sans-serif",
                mb: 2,
              }}
            >
              California Store
            </Typography>
            <Grid container spacing={2}>
              <Grid size={6}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 600,
                    color: "#2c3e50",
                    mb: 1,
                  }}
                >
                  Address
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#666",
                    mb: 2,
                    lineHeight: 1.6,
                  }}
                >
                  3245 Abbot Key BLVD <br />
                  PH Venice CAD
                </Typography>
                <Link
                  href="#"
                  sx={{
                    color: "#9c27b0",
                    fontWeight: 500,
                    textDecoration: "none",
                    "&:hover": {
                      textDecoration: "underline",
                    },
                  }}
                >
                  Get Direction
                </Link>
              </Grid>
              <Grid size={6}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 600,
                    color: "#2c3e50",
                    mb: 1,
                  }}
                >
                  Hour of operation
                </Typography>
                <Grid container spacing={2}>
                  <Grid size={6}>
                    <Typography variant="body2" sx={{ color: "#666" }}>
                      Mon-Fr
                    </Typography>
                  </Grid>
                  <Grid size={6}>
                    <Typography
                      variant="body2"
                      sx={{ color: "#666", fontWeight: 500 }}
                    >
                      08:30-20:00
                    </Typography>
                  </Grid>
                  <Grid size={6}>
                    <Typography variant="body2" sx={{ color: "#666" }}>
                      Sat & Sun
                    </Typography>
                  </Grid>
                  <Grid size={6}>
                    <Typography
                      variant="body2"
                      sx={{ color: "#666", fontWeight: 500 }}
                    >
                      09:30-21:30
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>
              <Grid size={6}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 600,
                    color: "#2c3e50",
                    mb: 1,
                  }}
                >
                  Contact
                </Typography>
                <Typography variant="body2" sx={{ color: "#666", mb: 1 }}>
                  Mobile <b style={{ color: "#2c3e50" }}>068 26589996</b>
                </Typography>
                <Typography variant="body2" sx={{ color: "#666", mb: 1 }}>
                  HotLine <b style={{ color: "#2c3e50" }}>1900 268</b>
                </Typography>
                <Typography variant="body2" sx={{ color: "#666" }}>
                  E-matholo@grocs.com
                </Typography>
              </Grid>
              <Grid size={6}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 600,
                    color: "#2c3e50",
                    mb: 1,
                  }}
                >
                  Social media
                </Typography>
                <Grid container spacing={2}>
                  <Grid size={3} container justifyContent="center">
                    <InstagramIcon sx={{ color: "#e1306c" }} />
                  </Grid>
                  <Grid size={3} container justifyContent="center">
                    <XIcon sx={{ color: "#000" }} />
                  </Grid>
                  <Grid size={3} container justifyContent="center">
                    <FacebookIcon sx={{ color: "#3b5998" }} />
                  </Grid>
                  <Grid size={3} container justifyContent="center">
                    <YouTubeIcon sx={{ color: "#ff0000" }} />
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <img
              src="/assets/store-02.webp"
              style={{
                width: "100%",
                borderRadius: "8px",
                marginBottom: "1rem",
              }}
              alt="New York Store"
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
