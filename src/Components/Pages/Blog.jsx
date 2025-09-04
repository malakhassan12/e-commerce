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

export default function Blog() {
  return (
    <Box sx={{ mt: 8, minHeight: "100vh", textTransform: "capitalize" }}>
      <Container
        sx={{
          textTransform: "capitalize",
          textAlign: "center",
          padding: "1rem",
        }}
      >
        <h1>News</h1>
        <Grid container spacing={2}>
          <Grid className="myBlog" size={{ xs: 12, md: 4, sm: 6 }}>
            <div
              style={{
                backgroundImage: "url('/assets/images/blog-1.webp')",
                backgroundSize: "cover",
              }}
            >
              <p>Naturals Cleansers</p>
            </div>
            <p>Procedure To Apply Luxury Beauty Cosmetic Cream</p>
          </Grid>

          <Grid className="myBlog" size={{ xs: 12, md: 4, sm: 6 }}>
            <div
              style={{
                backgroundImage: "url('/assets/images/blog-2.webp')",
                backgroundSize: "cover",
              }}
            >
              <p>Cosmetics</p>
            </div>
            <p>Select Good High End Cosmetic Products Maka Up</p>
          </Grid>

          <Grid className="myBlog" size={{ xs: 12, md: 4, sm: 6 }}>
            <div
              style={{
                backgroundImage: "url('/assets/images/blog-3.webp')",
                backgroundSize: "cover",
              }}
            >
              <p>Make up</p>
            </div>
            <p>I Believe That All Women Are Pretty Without Makeup</p>
          </Grid>

          <Grid className="myBlog" size={{ xs: 12, md: 4, sm: 6 }}>
            <div
              style={{
                backgroundImage: "url('/assets/images/blog-4.webp')",
                backgroundSize: "cover",
              }}
            >
              <p>Naturals Cleansers</p>
            </div>
            <p>Herbal Ingredients And Their Role In Beauty Creams</p>
          </Grid>

          <Grid className="myBlog" size={{ xs: 12, md: 4, sm: 6 }}>
            <div
              style={{
                backgroundImage: "url('/assets/images/blog-5.webp')",
                backgroundSize: "cover",
              }}
            >
              <p>Naturals Cleansers</p>
            </div>
            <p>All Essential Nutrients Your Skin Requires At Night</p>
          </Grid>

          <Grid className="myBlog" size={{ xs: 12, md: 4, sm: 6 }}>
            <div
              style={{
                backgroundImage: "url('/assets/images/blog-6.webp')",
                backgroundSize: "cover",
              }}
            >
              <p>Make up</p>
            </div>
            <p>How To Find The Best Brow Shape For Your Face</p>
          </Grid>

          <Grid className="myBlog" size={{ xs: 12, md: 4, sm: 6 }}>
            <div
              style={{
                backgroundImage: "url('/assets/images/blog-7.webp')",
                backgroundSize: "cover",
              }}
            >
              <p>Naturals Cleansers</p>
            </div>
            <p>Perfect Way To Find Your Lip Combo For Everyday Lip Makeup</p>
          </Grid>

          <Grid className="myBlog" size={{ xs: 12, md: 4, sm: 6 }}>
            <div
              style={{
                backgroundImage: "url('/assets/images/blog-8.webp')",
                backgroundSize: "cover",
              }}
            >
              <p>Organc</p>
            </div>
            <p>Morning beauty routine: our main rules</p>
          </Grid>

          <Grid className="myBlog" size={{ xs: 12, md: 4, sm: 6 }}>
            <div
              style={{
                backgroundImage: "url('/assets/images/blog-9.webp')",
                backgroundSize: "cover",
              }}
            >
              <p>Make up</p>
            </div>
            <p>Some beaty secrets from our editor in chief</p>
          </Grid>

          <Grid className="myBlog" size={{ xs: 12, md: 4, sm: 6 }}>
            <div
              style={{
                backgroundImage: "url('/assets/images/blog-10.webp')",
                backgroundSize: "cover",
              }}
            >
              <p>Coumetics</p>
            </div>
            <p>Easy affordable make up look</p>
          </Grid>

          <Grid className="myBlog" size={{ xs: 12, md: 4, sm: 6 }}>
            <div
              style={{
                backgroundImage: "url('/assets/images/blog-11.webp')",
                backgroundSize: "cover",
              }}
            >
              <p>Natural Cleane</p>
            </div>
            <p>When The Eye Makes A Statement. The Lips Should</p>
          </Grid>

          <Grid className="myBlog" size={{ xs: 12, md: 4, sm: 6 }}>
            <div
              style={{
                backgroundImage: "url('/assets/images/blog-12.webp')",
                backgroundSize: "cover",
              }}
            >
              <p>Make Up</p>
            </div>
            <p>I Believe That All Women Are Pretty Without Makeup</p>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
