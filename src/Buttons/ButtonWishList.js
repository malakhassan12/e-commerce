import { useSnackbar } from "notistack";
import { useDispatch, useSelector } from "react-redux";
import { add } from "../../managment/WishListManag";

// ================================ MUI ============================
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import IconButton from "@mui/material/IconButton";

export default function ButtonWishList({ product }) {
  const resultWishList = useSelector((state) => state.storeWishList.WishList);
  const { enqueueSnackbar } = useSnackbar();
  const Dispatch = useDispatch();

  const handleClickVariant = (list, variant) => () => {
    // variant could be success, error, warning, info, or default

    if (list == "Wish List") {
      let isExist = false;
      resultWishList.map((ele) => {
        if (ele.id == product.id) {
          isExist = true;
        }
      });
      if (!isExist) {
        enqueueSnackbar(`${product.name} added to ${list}`, { variant }); // variant = 'success', 'error', ...
        Dispatch(add(product));
      } else {
        enqueueSnackbar(`${product.name} already in ${list}`, {
          variant: "info",
        }); // variant = 'success', 'error', ...
      }
    }
  };
  return (
    <IconButton
      size="large"
      color="inherit"
      sx={{
        bgcolor: (theme) => theme.palette.primary.light,
      }}
      onClick={handleClickVariant("Wish List", "success")}
    >
      <FavoriteBorderIcon />
    </IconButton>
  );
}
