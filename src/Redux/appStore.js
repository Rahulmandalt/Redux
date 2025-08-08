import { configureStore } from "@reduxjs/toolkit";
 import xyz from "../Redux/cartSlice"
const appStore = configureStore({
    reducer:{
     cart: xyz

    }
})


export default appStore;