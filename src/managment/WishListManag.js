import { createSlice } from "@reduxjs/toolkit";

const saveToLocalStorage = (cart) => {
  localStorage.setItem("WishList", JSON.stringify(cart));
};

const loadFromLocalStorage = () => {
  const data = localStorage.getItem("WishList");
  return data ? JSON.parse(data) : [];
};
export const sliceWishList = createSlice({
  name: "sliceWishList",
  initialState: {
    WishList: loadFromLocalStorage(),
  },
  reducers: {
    add: (state, action) => {
      state.WishList.push(action.payload);
      saveToLocalStorage(state.WishList);
    },
    remove: (state, action) => {
      state.WishList = state.WishList.filter((item) => {
        return item.id != action.payload;
      });
      saveToLocalStorage(state.WishList);
    },
    reset: (state, action) => {
      saveToLocalStorage(state.WishList);
    },
  },
});
export const { add, remove, reset } = sliceWishList.actions;
export default sliceWishList.reducer;
