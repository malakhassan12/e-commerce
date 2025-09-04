import { createSlice } from "@reduxjs/toolkit";
const saveToLocalStorage = (cart) => {
  localStorage.setItem("Cart", JSON.stringify(cart));
};

const loadFromLocalStorage = () => {
  const data = localStorage.getItem("Cart");
  return data ? JSON.parse(data) : [];
};
export const sliceCart = createSlice({
  name: "sliceCart",
  initialState: {
    Cart: loadFromLocalStorage(),
    // Cart : [{Product} , {Product} , ....]
  },
  reducers: {
    addition: (state, action) => {
      state.Cart.push(action.payload);
      saveToLocalStorage(state.Cart);
    },
    deletion: (state, action) => {
      state.Cart = state.Cart.filter((item) => {
        return item.id != action.payload;
      });
      saveToLocalStorage(state.Cart);
    },
    resettion: (state, action) => {
      state.Cart = [];
      saveToLocalStorage(state.Cart);
    },
    updateItemCount: (state, action) => {
      const { id, count } = action.payload;
      const item = state.Cart.find((item) => item.id === id);
      if (item) {
        item.count = count;
      }
      saveToLocalStorage(state.Cart);
    },
  },
});

export const { addition, deletion, resettion, updateItemCount } =
  sliceCart.actions;
export default sliceCart.reducer;
