import { createSlice } from "@reduxjs/toolkit";

const saveToLocalStorage = (cart) => {
  localStorage.setItem("Product", JSON.stringify(cart));
};

const loadFromLocalStorage = () => {
  const data = localStorage.getItem("Product");
  return data ? JSON.parse(data) : {};
};
export const sliceProduct = createSlice({
  name: "sliceProduct",
  initialState: {
    Product: loadFromLocalStorage(),
  },
  reducers: {
    update: (state, action) => {
      state.Product = action.payload;
      saveToLocalStorage(state.Product);
    },
  },
});
export const { update } = sliceProduct.actions;
export default sliceProduct.reducer;
