import { useSnackbar } from "notistack";
import { useDispatch, useSelector } from "react-redux";
import { addition, deletion } from "../../managment/CartManag";
import { useState } from "react";

// ================================ MUI ============================
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import IconButton from "@mui/material/IconButton";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useEffect } from "react";

export default function ButtonCart({ product }) {
  const resultCart = useSelector((state) => state.storeCart.Cart);
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const [inCart, setInCart] = useState(false);

  const handleClickVariant = (list, variant) => () => {
    if (list === "Cart") {
      const isExist = resultCart.some((ele) => ele.id === product.id);

      if (!isExist) {
        enqueueSnackbar(`${product.name} added to ${list}`, { variant });
        dispatch(
          addition({
            id: product.id,
            name: product.name,
            img1: product.img1,
            img2: product.img2,
            price: product.price,
            count: 1,
          })
        );
        setInCart(true);
      } else {
        enqueueSnackbar(`${product.name} is removed from ${list}`, {
          variant: "error",
        });
        dispatch(deletion(product.id));
        setInCart(false);
      }
    }
  };

  useEffect(() => {
    const savedCart = localStorage.getItem("Cart");
    if (savedCart) {
      const parsed = JSON.parse(savedCart);
      const isExist = parsed.some((item) => item.id === product.id);
      setInCart(isExist);
    }
  }, [product.id]);

  return (
    <IconButton
      size="large"
      color="inherit"
      sx={{
        bgcolor: (theme) => theme.palette.primary.light,
      }}
      onClick={handleClickVariant("Cart", "success")}
    >
      {inCart == true ? (
        <ShoppingCartIcon sx={{ color: "#4bcf4b" }} />
      ) : (
        <AddShoppingCartIcon />
      )}
    </IconButton>
  );
}
