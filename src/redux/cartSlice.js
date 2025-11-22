import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name:"cart",
  initialState:{
    cartProducts:[],
    loading:false,
    error:null,
    numOfItem:0
  },
  reducers:{
    setCart:(state,action)=>{
      state.cartProducts = action.payload
      state.numOfItem = state.cartProducts.length
    },
    addToCart:(state,action)=>{
      state.cartProducts.push(action.payload)
      state.numOfItem = state.cartProducts.length
    },
    removeItem:(state,action)=>{
      state.cartProducts.splice(state.cartProducts?.indexOf(action.payload),1)
      state.numOfItem = state.cartProducts.length
    },
    clearCart:(state)=>{
      state.cartProducts.length = 0
      state.numOfItem = 0
    }
  }
})

export const {addToCart,removeItem,setCart,clearCart} = cartSlice.actions;

export default cartSlice.reducer