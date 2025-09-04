import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swipper from "../../Swiper/Swiper";
import { addition, updateItemCount } from "../../managment/CartManag";
import { useEffect } from "react";
import { useSnackbar } from "notistack";

// ================================ MUI ========================================
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Radio from "@mui/material/Radio";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import Button from "@mui/material/Button";
import Count from "../Counts/Count";

export default function ProductDetails() {
  const product = useSelector((state) => state.storeProduct.Product);
  const [img, setImg] = useState(product.img1);
  const navigate = useNavigate();
  const resultCart = useSelector((state) => state.storeCart.Cart);
  const productInCart = resultCart.find((item) => item.id === product.id);
  const count = productInCart ? productInCart.count : 1;
  const { enqueueSnackbar } = useSnackbar();
  const Dispatch = useDispatch();
  const handleClickVariant = (list, variant) => () => {
    // variant could be success, error, warning, info, or default

    if (list == "Cart") {
      let isExist = false;
      resultCart.map((ele) => {
        if (ele.id == product.id) {
          isExist = true;
        }
      });
      if (!isExist) {
        enqueueSnackbar(`${product.name} added to ${list}`, { variant }); // variant = 'success', 'error', ...
        Dispatch(
          addition({
            id: product.id,
            name: product.name,
            img1: product.img1,
            img2: product.img2,
            price: product.price,
            count: count,
          })
        );
      } else {
        enqueueSnackbar(`${product.name} already in ${list}`, {
          variant: "info",
        }); // variant = 'success', 'error', ...
      }
      console.log(resultCart);
    }
  };

  useEffect(() => {
    setImg(product.img1); // update main image whenever Redux product changes
  }, [product]);

  return (
    <Box sx={{ mt: 8, minHeight: "100vh" }}>
      <Container
        sx={{
          textTransform: "capitalize",
          padding: "2rem",
          fontWeight: "bold",
          color: "black",
        }}
      >
        <Grid container spacing={2} alignItems="flex-start">
          {/* Thumbnail Images */}
          <Grid
            size={{ xs: 6, md: 2 }}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              alignItems: "center",
            }}
          >
            <Button
              sx={{
                padding: 0,
              }}
            >
              <img
                src={product.img1}
                style={{
                  width: "50%",
                  border: "2px solid #cbbdbd",
                  borderRadius: "8px",
                  "&:hover": { borderColor: "rgb(181 180 180)" },
                  objectFit: "cover",
                }}
                onClick={() => {
                  setImg(product.img1);
                }}
              />
            </Button>
            <Button
              sx={{
                padding: 0,
              }}
            >
              <img
                src={product.img2}
                style={{
                  width: "50%",
                  border: "2px solid #cbbdbd",
                  objectFit: "cover",
                  borderRadius: "8px",
                  "&:hover": { borderColor: "rgb(181 180 180)" },
                }}
                onClick={() => {
                  setImg(product.img2);
                }}
              />
            </Button>
          </Grid>

          {/* Main Product Image */}
          <Grid size={{ xs: 6, md: 4 }}>
            <img
              src={img}
              style={{
                width: "100%",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                objectFit: "cover",
              }}
            />
          </Grid>

          {/* Product Details */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
              fontWeight: "normal",
            }}
          >
            {/* Price & Title */}
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <p style={{ fontSize: "1.2rem", color: "#555" }}>
                {product.price}
              </p>
              <Button
                variant="contained"
                sx={{
                  bgcolor: "black",
                  fontSize: { md: "0.75rem", xs: "1rem", sm: "0.75rem" },
                }}
                onClick={() => navigate(-1)}
              >
                Back
              </Button>
            </div>
            <h1 style={{ fontSize: "1.8rem", fontWeight: "bold" }}>
              {product.name}
            </h1>

            {/* Quantity & Buttons */}
            <div>
              <p style={{ marginBottom: "0.5rem" }}>Quantity</p>
              <Grid container spacing={2} alignItems="center">
                <Grid
                  container
                  spacing={1}
                  size={{ sm: 4, xs: 6 }}
                  alignItems="center"
                  justifyContent="center"
                >
                  <Count
                    id={product.id}
                    count={count}
                    onChange={(id, newCount) => {
                      if (productInCart) {
                        if (count !== newCount) {
                          enqueueSnackbar(`${product.name} added to Cart`, {
                            variant: "success",
                          });
                        }
                        Dispatch(updateItemCount({ id, count: newCount }));
                      } else {
                        Dispatch(
                          addition({
                            id: product.id,
                            name: product.name,
                            img1: product.img1,
                            img2: product.img2,
                            price: product.price,
                            count: newCount,
                          })
                        );
                      }
                    }}
                  />
                </Grid>

                <Grid size={{ sm: 8, xs: 6 }}>
                  <Button
                    variant="contained"
                    sx={{ bgcolor: "black", color: "white", width: "100%" }}
                    onClick={handleClickVariant("Cart", "success")}
                  >
                    Add to Cart
                  </Button>
                </Grid>

                <Grid size={12}>
                  <Button
                    variant="outlined"
                    sx={{ borderColor: "black", color: "black", width: "100%" }}
                  >
                    Buy it now
                  </Button>
                </Grid>
              </Grid>
            </div>

            {/* Extra Info */}
            <div style={{ fontSize: "0.9rem", color: "#444" }}>
              <p>
                <b>Vendor:</b> Vendor 4
              </p>
              <p>
                <b>Collections:</b> Doauty & Cosmetics Bestseller. Featured Now
                Amval Skincare under 540
              </p>
              <p>
                <b>SKU:</b> 501
              </p>
            </div>
          </Grid>
        </Grid>
      </Container>
      <Container>
        <p>
          <b>Description</b> and Shopping return
        </p>
        <p>
          <b>For Normal Oily Combination Skin Types</b>
        </p>
        <p>
          Complexion-perfecting natural foundation enriched with
          antioxidant-packed superfruits, vitamins, and other skin-nounshing
          nutments
        </p>
        <h4>Benefits</h4>
        <ul>
          <li>Buildable medium-to-full coverage</li>
          <li>Weightless ary feel-no coking</li>
          <li>Long-wearing</li>
          <li>Evans skin tone</li>
          <li>Avalable in 07 shades (all exclusive to Molkeaholic</li>
        </ul>
      </Container>
      <Container>
        <Swipper />
      </Container>
    </Box>
  );
}
