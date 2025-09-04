import { useSnackbar } from "notistack";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../../managment/WishListManag";
import { use, useEffect, useState } from "react";
// ================================ MUI ============================
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import IconButton from "@mui/material/IconButton";
import FavoriteIcon from "@mui/icons-material/Favorite";
export default function ButtonWishList({ product }) {
  const resultWishList = useSelector((state) => state.storeWishList.WishList);
  const { enqueueSnackbar } = useSnackbar();
  const Dispatch = useDispatch();
  const [inWish, setInWish] = useState(false);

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
        setInWish(true);
      } else {
        enqueueSnackbar(`${product.name} removed form  ${list}`, {
          variant: "error",
        });
        Dispatch(remove(product.id));
        setInWish(false);
      }
    }
  };

  useEffect(() => {
    const savedCart = localStorage.getItem("WishList");
    if (savedCart) {
      const parsed = JSON.parse(savedCart);
      const isExist = parsed.some((item) => item.id === product.id);
      setInWish(isExist);
    }
  }, [product.id]);

  return (
    <IconButton
      size="large"
      color="inherit"
      sx={{
        bgcolor: (theme) => theme.palette.primary.light,
      }}
      onClick={handleClickVariant("Wish List", "success")}
    >
      {inWish ? (
        <FavoriteIcon sx={{ color: "#f55b5b" }} />
      ) : (
        <FavoriteBorderIcon />
      )}
    </IconButton>
  );
}
