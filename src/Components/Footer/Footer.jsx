// ============================= MUI ====================
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";

export default function Footer() {
  return (
    <Box sx={{ backgroundColor: (theme) => theme.palette.primary.light }}>
      <Container>
        <Grid container spacing={2} sx={{ padding: "2rem" }}>
          <Grid
            size={12}
            container
            spacing={2}
            sx={{ justifyContent: "center", alignItems: "center" }}
          >
            <Grid
              size={{ sm: 6, md: 3, xs: 12 }}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: { xs: "center", sm: "flex-start" },
                height: { md: "100%" },
              }}
            >
              <h5>Company</h5>
              <p>
                Find a location nearest you see <b>Our store</b>
              </p>
              <a className="footerA">+391 (0):35 2568 4593</a>
              <a className="footerA">holoddomain.com</a>
            </Grid>
            <Grid
              size={{ sm: 6, md: 2, xs: 12 }}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: { xs: "center", sm: "flex-start" },
                height: { md: "100%" },
              }}
            >
              <h5>Useful Links</h5>

              <a className="footerA">-New Products</a>
              <a className="footerA">-Best Sellers</a>
              <a className="footerA">-Bundle & Save</a>
              <a className="footerA">-Online Gift Cara</a>
            </Grid>
            <Grid
              size={{ sm: 6, md: 2, xs: 12 }}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: { xs: "center", sm: "flex-start" },
                height: { md: "100%" },
              }}
            >
              <h5>Information</h5>

              <a className="footerA">-Stody Return</a>
              <a className="footerA">-Contact Us</a>
              <a className="footerA">-Shipping FAQ</a>
              <a className="footerA">-Terms & Conditions</a>
              <a className="footerA">-Privacy Policy</a>
            </Grid>
            <Grid
              size={{ sm: 6, md: 4, xs: 12 }}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: { xs: "center", sm: "flex-start" },
                height: { md: "100%" },
                textAlign: { xs: "center", sm: "start" },
              }}
            >
              <h5>Good emails</h5>

              <p>
                Enter your emal below to be the first to know about new
                oslections and product launches
              </p>

              <Grid container spacing={2}>
                <Grid size={{ sm: 8, xs: 12 }}>
                  <TextField
                    id="email-basic"
                    label="Enter your email addres"
                    variant="outlined"
                    sx={{ color: "black !important" }}
                  />
                </Grid>
                <Grid
                  size={{ sm: 4, xs: 12 }}
                  sx={{ justifyContent: "center", alignItems: "center" }}
                  container
                >
                  <Button
                    variant="contained"
                    sx={{
                      bgcolor: "black",
                      fontSize: { md: "0.75rem", xs: "1rem", sm: "0.75rem" },
                    }}
                  >
                    Subscribe
                  </Button>
                </Grid>
              </Grid>
            </Grid>
          </Grid>

          <Grid size={12} container spacing={2}>
            <Grid
              size={{ md: 6, xs: 12 }}
              container
              spacing={2}
              sx={{ justifyContent: "center", alignItems: "center" }}
            >
              <Grid size={{ xs: 12, sm: 8 }} sx={{ textAlign: "center" }}>
                <p>Glowing 2005 Powered by Shopify</p>
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }} container spacing={2}>
                <Grid size={3} container sx={{ justifyContent: "center" }}>
                  <InstagramIcon />
                </Grid>
                <Grid size={3} container sx={{ justifyContent: "center" }}>
                  <XIcon />
                </Grid>
                <Grid size={3} container sx={{ justifyContent: "center" }}>
                  <FacebookIcon />
                </Grid>
                <Grid size={3} container sx={{ justifyContent: "center" }}>
                  <YouTubeIcon />
                </Grid>
              </Grid>
            </Grid>
            <Grid
              size={{ md: 3, xs: 12, sm: 6 }}
              container
              spacing={2}
              sx={{ justifyContent: "center", alignItems: "center" }}
            >
              <h1>BLUSHIFY</h1>
            </Grid>
            <Grid
              size={{ md: 3, xs: 12, sm: 6 }}
              container
              spacing={2}
              sx={{ justifyContent: "center", alignItems: "center" }}
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <Grid item size={2} key={num}>
                  <img
                    src={`/assets/payment-${num}.svg`} // or .png
                    alt={`Payment ${num}`}
                    style={{ width: "100%", height: "auto" }}
                  />
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
