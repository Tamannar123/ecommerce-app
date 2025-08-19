import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/Product/ProductSlice";
import cartReducer from "../features/Product/cart/cartSlice"

export const store = configureStore({
  reducer: {
    product: productReducer,
    cart: cartReducer,
  },
});
