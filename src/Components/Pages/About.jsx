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

export default function About() {
  return (
    <Box sx={{ mt: 8, minHeight: "100vh", textTransform: "capitalize" }}>
      <Box
        sx={{
          backgroundImage: "url('/assets/bg-about.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "70vh",
          padding: "4rem",
          fontWeight: "bold",

          height: "100%",
        }}
      >
        <div
          style={{
            padding: "4rem",
            fontWeight: "bold",
            width: "100%",
            height: "100%",
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              color: "rgba(0,0,0,0.2)",
              padding: 0,
              margin: 0,
              fontSize: { xs: "0.8rem", md: "1rem" },
            }}
          >
            NTROOUCNG
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontWeight: "bold",
              fontSize: { xs: "2.5rem", md: "3.5rem" },
              color: "#2c3e50",
              lineHeight: 1.2,
            }}
          >
            About Glowing
          </Typography>
        </div>
      </Box>
      <Box sx={{ mt: 10, backgroundColor: "white" }}>
        <Container>
          <Grid container spacing={2}>
            <Grid
              size={12}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <img
                src="/assets/about-head-shape.webp"
                style={{ width: "9%" }}
              />
              <Typography
                variant="h3"
                sx={{
                  fontWeight: "bold",
                  fontSize: { xs: "1.5rem", md: "1.8rem" },
                  color: "#2c3e50",
                  fontFamily: "'Poppins', sans-serif",
                  lineHeight: 1.5,
                  my: 2,
                  textAlign: "center",
                }}
              >
                We strive to live with compassion,
                <br />
                kindness and empathy
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "#555",
                  fontSize: { xs: "0.9rem", md: "1rem" },
                  lineHeight: 1.8,
                  maxWidth: "800px",
                }}
              >
                So-called such der parts out there rest sweatpants they got
                brocar ond love ther shapes Not cool Our ghly inted fabric holds
                its form offer repotud wer Pla. Alzayor dos no prob. So you can
                wear the day Get
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <img
                src="/assets/banner-female-2.webp"
                style={{ width: "100%" }}
              />
            </Grid>
            <Grid
              size={{ xs: 12, sm: 6 }}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontSize: { xs: "1.4rem", md: "1.6rem" },
                  fontWeight: 600,
                  color: "#34495e",
                  fontFamily: "'Poppins', sans-serif",
                  mb: 2,
                }}
              >
                Give your skin healthy glow every thing
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "#666",
                  fontSize: { xs: "0.9rem", md: "1rem" },
                  lineHeight: 1.7,
                }}
              >
                Withrodont hydration screened with prem ngrederts to restore
                balanceres glove and loop your complexion healthy every day.
                Experenor the perfect blond of neunshment and try for a
                naturally Luminous ook.
              </Typography>
            </Grid>
            <Grid
              size={{ xs: 12, sm: 6 }}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontSize: { xs: "1.4rem", md: "1.6rem" },
                  fontWeight: 600,
                  color: "#34495e",
                  fontFamily: "'Poppins', sans-serif",
                  mb: 2,
                }}
              >
                Our mission
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "#666",
                  fontSize: { xs: "0.9rem", md: "1rem" },
                  lineHeight: 1.7,
                }}
              >
                Wo bolove i heo rodov podhoughtful crafted with hg-quality
                negrodents to nounsh protes sand amonce your natural groce
                dancewangrice in Experience the perfect funion ofscence and
                nature for skincare that truly transforms.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <img src="/assets/discover-1.webp" style={{ width: "100%" }} />
            </Grid>
            <Grid size={12} sx={{ paddingTop: "3rem" }}>
              <h5
                style={{
                  fontWeight: "bold",
                  textAlign: "center",
                  fontSize: { xs: "1.1rem", md: "1.2rem" },
                  color: "#2c3e50",
                  fontFamily: "'Poppins', sans-serif",
                  lineHeight: 1.6,
                  mb: 4,
                  px: 2,
                }}
              >
                "Quality products at great prices, delivering the perfect mix of{" "}
                <br />
                affordability and excellence. Each item ensures great value for
                money."
              </h5>
              <br />
              <Grid container spacing={2}>
                <Grid size={{ xs: 6, md: 2, sm: 4 }}>
                  <img
                    src="/assets/brand-logo-1.png"
                    style={{ width: "100%" }}
                  />
                </Grid>
                <Grid size={{ xs: 6, md: 2, sm: 4 }}>
                  <img
                    src="/assets/brand-logo-2.png"
                    style={{ width: "100%" }}
                  />
                </Grid>
                <Grid size={{ xs: 6, md: 2, sm: 4 }}>
                  <img
                    src="/assets/brand-logo-3.png"
                    style={{ width: "100%" }}
                  />
                </Grid>
                <Grid size={{ xs: 6, md: 2, sm: 4 }}>
                  <img
                    src="/assets/brand-logo-4.png"
                    style={{ width: "100%" }}
                  />
                </Grid>
                <Grid size={{ xs: 6, md: 2, sm: 4 }}>
                  <img
                    src="/assets/brand-logo-5.png"
                    style={{ width: "100%" }}
                  />
                </Grid>
                <Grid size={{ xs: 6, md: 2, sm: 4 }}>
                  <img
                    src="/assets/brand-logo-6.png"
                    style={{ width: "100%" }}
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Box sx={{ padding: "1rem", textAlign: "center", mt: 10 }}>
        <Container>
          <h3
            style={{
              fontSize: { xs: "1.8rem", md: "2.2rem" },
              fontWeight: 600,
              color: "#2c3e50",
              mb: 2,
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            We pride ourselves on having a team of highly skilled
          </h3>
          <Grid container spacing={2} sx={{ padding: "4rem" }}>
            <Grid size={{ xs: 12, sm: 4 }}>
              <div className="about">
                <img src="/assets/team-1.webp" style={{ width: "100%" }} />
                <Typography
                  variant="body2"
                  sx={{
                    color: "#666",
                    fontSize: "0.9rem",
                  }}
                  className="about-p"
                >
                  Our visionary founder with 15 years of experience in cosmetic
                  chemistry. Slova specializes in developing innovative
                  formulations that combine scientific precision with natural
                  ingredients.
                </Typography>
              </div>
              <h6
                style={{
                  fontWeight: 600,
                  color: "#2c3e50",
                  mb: 1,
                }}
              >
                Slova Fedutik
              </h6>
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <div className="about">
                <img src="/assets/team-2.webp" style={{ width: "100%" }} />
                <Typography
                  variant="body2"
                  sx={{
                    color: "#666",
                    fontSize: "0.9rem",
                  }}
                  className="about-p"
                >
                  Head of Product Development, Jennifer brings a holistic
                  approach to skincare. With a background in dermatology and
                  herbal medicine, she ensures our products are both effective
                  and gentle on all skin types.
                </Typography>
              </div>

              <h6
                style={{
                  fontWeight: 600,
                  color: "#2c3e50",
                  mb: 1,
                }}
              >
                Jennifer C
              </h6>
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <div className="about">
                <img src="/assets/team-3.webp" style={{ width: "100%" }} />
                <Typography
                  variant="body2"
                  sx={{
                    color: "#666",
                    fontSize: "0.9rem",
                  }}
                  className="about-p"
                >
                  Our customer experience director, Valeriia ensures every
                  interaction with our brand is exceptional. She leads our
                  sustainability initiatives and community outreach programs
                  with passion and dedication.
                </Typography>
              </div>
              <h6
                style={{
                  fontWeight: 600,
                  color: "#2c3e50",
                  mb: 1,
                }}
              >
                Valeriia Nadopta
              </h6>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
