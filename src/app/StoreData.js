import { configureStore } from "@reduxjs/toolkit";
import sliceWishList from "../managment/WishListManag";
import ProductManag from "../managment/ProductManag";
import sliceCart from "../managment/CartManag";

export const myRedux = configureStore({
  reducer: {
    storeWishList: sliceWishList,
    storeProduct: ProductManag,
    storeCart: sliceCart,
  },
});
