import { useSnackbar } from "notistack";
import { useDispatch, useSelector } from "react-redux";
import { addition } from "../../managment/CartManag";

// ================================ MUI ============================
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import IconButton from "@mui/material/IconButton";

export default function ButtonCart({ product }) {
  const resultCart = useSelector((state) => state.storeCart.Cart);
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
        Dispatch(addition(product));
      } else {
        enqueueSnackbar(`${product.name} already in ${list}`, {
          variant: "info",
        }); // variant = 'success', 'error', ...
      }
      console.log(resultCart);
    }
  };

  return (
    <IconButton
      size="large"
      color="inherit"
      sx={{
        bgcolor: (theme) => theme.palette.primary.light,
      }}
      onClick={handleClickVariant("Cart", "success")}
    >
      <AddShoppingCartIcon />
    </IconButton>
  );
}
