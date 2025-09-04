import { useState, useEffect } from "react";
import { motion, AnimatePresence, delay } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode, Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import { useContext } from "react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { useDispatch, useSelector } from "react-redux";
import { update } from "../../managment/ProductManag";
import ButtonCart from "../Buttons/ButtonCart";
import ButtonWishList from "../Buttons/ButtonWishList";

// ================================ MUI ========================================
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import productcontext from "../../Contexts/ProductContext";
import Swipper from "../../Swiper/Swiper";

const slides = [
  {
    h3: "- GET THE GLOW -",
    h1: (
      <>
        Be Your Kind
        <br />
        of Beauty
      </>
    ),
    img: "/assets/hero-bg-1.webp",
  },
  {
    h3: "- NEW COLLECTION -",
    h1: (
      <>
        Get The Perfectly
        <br />
        Hydrated Skin
      </>
    ),
    img: "/assets/hero-bg-2.webp",
  },
  {
    h3: "- ESSENTIAL ITEMS -",
    h1: (
      <>
        Beauty Inspired
        <br />
        by Real Life
      </>
    ),
    img: "/assets/hero-bg-3.webp",
  },
];

export default function Home() {
  const [index, setIndex] = useState(0);
  const Dispatch = useDispatch();

  const Products = useContext(productcontext);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log("malak");
      setIndex((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Box sx={{ mt: 8 }}>
      <AnimatePresence mode="wait">
        <div style={{ overflow: "hidden" }}>
          <motion.div
            key={slides[index].img}
            initial={{ scale: 1.8, transformOrigin: "center center" }}
            animate={{ scale: 1 }}
            transition={{ duration: 2 }}
            style={{
              backgroundImage: `url(${slides[index].img})`,
              backgroundPosition: "center",
              backgroundSize: "cover",
              height: "73vh",
              display: "flex",
              justifyContent: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <Container
              sx={{
                display: "flex",
                alignItems: "center",
                position: "relative",
              }}
            >
              <motion.div
                key={slides[index].h3}
                initial={{ x: "-100%", opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 2 }}
              >
                <h3>{slides[index].h3}</h3>
                <h1>{slides[index].h1}</h1>
                <p>
                  Made using clean non-toxic ingredients, our products are{" "}
                  <br />
                  designed for everyone
                </p>
                <Button variant="contained" sx={{ bgcolor: "black" }}>
                  Shop now
                </Button>
              </motion.div>
            </Container>
          </motion.div>
        </div>
      </AnimatePresence>
      <Container
        sx={{ textAlign: "center", textTransform: "capitalize", mt: 10 }}
      >
        <Box>
          <h1>Our featured Products</h1>
          <p>Get the skin you want to feel</p>
        </Box>
        <Box>
          <Swipper />
        </Box>
      </Container>
      <Container sx={{ padding: "1rem", mt: 10, height: { md: "50vh" } }}>
        <Grid
          container
          spacing={2}
          sx={{ height: "100%", textTransform: "capitalize" }}
        >
          <Grid
            size={{ xs: 12, md: 6, sm: 6 }}
            sx={{
              backgroundImage: "url('/assets/banner-1.webp')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "12px",
              padding: "1rem",
            }}
          >
            <p>New Collection</p>
            <h2>
              Intensive Glow c+
              <br />
              Serum
            </h2>
            <Button
              variant="contained"
              sx={{
                bgcolor: "black",
                fontSize: { md: "0.75rem", xs: "1rem", sm: "0.75rem" },
              }}
            >
              Explore more
            </Button>
          </Grid>
          <Grid
            size={{ xs: 12, md: 6, sm: 6 }}
            sx={{
              backgroundImage: "url('/assets/banner-2.webp')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "12px",
              padding: "1rem",
            }}
          >
            <h2>25% off everything</h2>
            <p>
              Makeup with extended range in <br /> colors for every human
            </p>
            <Button
              variant="contained"
              sx={{
                bgcolor: "green",
                fontSize: { md: "0.75rem", xs: "1rem", sm: "0.75rem" },
              }}
            >
              Shop now
            </Button>
          </Grid>
        </Grid>
      </Container>
      <Container>
        <Grid container spacing={2} sx={{ textAlign: "center", mt: 10 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <img src="assets/service-icon-1.svg" />
            <h5>Free Shipping</h5>
            <p>Free Shipping for orders over $130</p>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            {" "}
            <img src="assets/service-icon-2.svg" />
            <h5>Returns</h5>
            <p>Within 30 days for an exchange</p>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            {" "}
            <img src="assets/service-icon-3.svg" />
            <h5>Online Support</h5>
            <p>24 hours a day, 7 days a week</p>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            {" "}
            <img src="assets/service-icon-4.svg" />
            <h5>Flexible Payment</h5>
            <p>Pay with Multiple Credit Cards</p>
          </Grid>
        </Grid>
      </Container>
      <Container>
        <Grid
          container
          spacing={2}
          sx={{ textAlign: "center", mt: 10, textTransform: "capitalize" }}
        >
          <Grid size={12}>
            <h2>As seen in</h2>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <img
              src="assets/brand-logo-2.png"
              style={{
                width: "40%",
              }}
            />

            <p>
              "Also the customer service is phenomenal. I would purchase again"
            </p>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            {" "}
            <img
              src="assets/brand-logo-1.png"
              style={{
                width: "40%",
              }}
            />
            <p>"Great product line. Very attentive staff to deal with."</p>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            {" "}
            <img
              src="assets/brand-logo-3.png"
              style={{
                width: "40%",
              }}
            />
            <p>
              "Are you looking to your beauty at an affordable price? Look no
              further"
            </p>
          </Grid>
        </Grid>
      </Container>
      <Container
        sx={{ mt: 10, textAlign: "center", textTransform: "capitalize" }}
      >
        <Grid container spacing={2}>
          <Grid size={12}>
            <h2>Customer favorite beauty essentials</h2>
            <p>
              Made using clean, non-toxic ingredients, our products are designed
              for everyone
            </p>
          </Grid>
          <Grid
            size={{ xs: 12, md: 5 }}
            sx={{
              position: "relative",
              backgroundImage: "url('/assets/banner-female.webp')",
              backgroundPosition: "center",
              backgroundSize: "cover",
              minHeight: "50vh",
            }}
          >
            {/* <img style={{ width: "100%" }} src="" /> */}
            <div
              style={{
                position: "absolute",
                color: "white",
                textAlign: "start",
                bottom: 0,
                padding: "2rem",
              }}
            >
              <h4>Empower yourself</h4>
              <p>Get the skin you want you feel</p>
              <Button
                variant="contained"
                sx={{
                  bgcolor: "black",
                  fontSize: { md: "0.75rem", xs: "1rem", sm: "0.75rem" },
                }}
                component={Link}
                to="/Shop"
              >
                Explore More
              </Button>
            </div>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Grid
              container
              spacing={4}
              sx={{ justifyContent: "space-between", height: "100%" }}
            >
              {Products.slice(8, 14).map((item) => (
                <Grid
                  size={{ xs: 12, sm: 4 }}
                  key={item.id}
                  className="product-item"
                  sx={{
                    display: "grid",
                    gap: "1rem",
                    position: "relative",
                  }}
                  onClick={() => {
                    Dispatch(update(item));
                  }}
                >
                  <Link to="/ProductDetails">
                    <div className="image-container">
                      <img
                        src={item.img1}
                        style={{ width: "100%", transition: "0.3s" }}
                        className="default-img"
                      />
                      <img
                        src={item.img2}
                        style={{ width: "100%", transition: "0.3s" }}
                        className="hover-img"
                      />
                    </div>
                  </Link>
                  <div className="wish-cart">
                    <ButtonCart product={item} />
                    <ButtonWishList product={item} />
                  </div>
                  <p>
                    <b>{item.price}</b>
                  </p>
                  <p>
                    <b>{item.name}</b>
                  </p>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>{" "}
      <Container
        sx={{ mt: 10, textAlign: "center", textTransform: "capitalize" }}
      >
        <Grid container spacing={2}>
          <Grid size={12}>
            <h2>More to discover</h2>
            <p>
              Our brands were designed to conveniently package your tanning
              essyntails while saving your money
            </p>
          </Grid>

          <Grid
            size={{ xs: 12, md: 6, sm: 6 }}
            sx={{
              borderRadius: "12px",
              padding: "1rem",
              overflow: "hidden",
            }}
          >
            <div style={{ overflow: "hidden" }}>
              <img
                style={{
                  width: "100%",
                  transition: "transform 0.2s ease-in-out",
                }}
                src="/assets/discover-1.webp"
                className="hover-scale"
              />
            </div>
            <h4>Summer Collection</h4>
            <Button
              variant="contained"
              sx={{
                bgcolor: "black",
                fontSize: { md: "0.75rem", xs: "1rem", sm: "0.75rem" },
                display: "flex",
                alignItems: "center",
                gap: "0.3rem",
                transition: "all 0.3s ease",
                "&:hover": {
                  bgcolor: "green",
                  "& .arrow": {
                    transform: "translateX(5px)",
                  },
                },
              }}
            >
              Shop now{" "}
              <ArrowForwardIcon
                className="arrow"
                sx={{ transition: "transform 0.3s ease" }}
              />
            </Button>
          </Grid>

          <Grid
            size={{ xs: 12, md: 6, sm: 6 }}
            sx={{
              borderRadius: "12px",
              padding: "1rem",
              overflow: "hidden",
            }}
          >
            <div style={{ overflow: "hidden" }}>
              <img
                style={{
                  width: "100%",
                  transition: "transform 0.2s ease-in-out",
                }}
                src="/assets/discover-2.webp"
                className="hover-scale"
              />
            </div>
            <h4>From our blog</h4>
            <Button
              variant="contained"
              sx={{
                bgcolor: "black",
                fontSize: { md: "0.75rem", xs: "1rem", sm: "0.75rem" },
                display: "flex",
                alignItems: "center",
                gap: "0.3rem",
                transition: "all 0.3s ease",
                "&:hover": {
                  bgcolor: "green",
                  "& .arrow": {
                    transform: "translateX(5px)",
                  },
                },
              }}
            >
              Shop now{" "}
              <ArrowForwardIcon
                className="arrow"
                sx={{ transition: "transform 0.3s ease" }}
              />
            </Button>
          </Grid>
        </Grid>
      </Container>
      <Container sx={{ mt: 10, mb: 10 }}>
        <Swiper
          modules={[FreeMode, Autoplay]}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 4,
            },
          }}
          slidesPerView={4}
          spaceBetween={30} // Add space between slides
          autoplay={{
            delay: 200,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          loop={true}
          freeMode={true}
          speed={1000}
          style={{ height: "100%" }} // Ensure Swiper has height
        >
          {[1, 2, 3, 4, 5].map((num) => (
            <SwiperSlide key={num}>
              <img
                src={`/assets/social-image-${num}.jpg`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover", // Prevent image distortion
                }}
                alt={`Social Image ${num}`}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </Box>
  );
}
