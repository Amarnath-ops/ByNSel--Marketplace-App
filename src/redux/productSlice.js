import { createSlice } from "@reduxjs/toolkit";
import AddProduct from "../components/SellForm";

const productSlice = createSlice({
  name:"products",
  initialState:{
    products:[],
    loading:false,
    error:null
  },
  reducers:{
    setProducts:(state,action)=>{
      state.products= action.payload;
      state.error = null
    },
    addProducts:(state,action)=>{
      state.products.unshift(action.payload);
      state.error = null

    }
  }
})

export const {setProducts} = productSlice.actions;

export default productSlice.reducer