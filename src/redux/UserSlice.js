import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name:"user",
  initialState:{
    currentUser:null,
    isLogin:false,
    loading:false,
    error:null
  },
  reducers:{
    loginStart:(state)=>{
      state.loading = true;
      state.error = null;
    },
    loginSuccess:(state,action)=>{
      state.loading = false;
      state.currentUser = action.payload;
      state.isLogin = true
    },
    loginFailure:(state,action)=>{
      state.loading= false;
      state.error = action.payload;
      state.isLogin = false
    },
    logOut:(state)=>{
      state.currentUser = null;
      state.isLogin = false
    }

  }
})

export const {loginStart,loginSuccess,loginFailure,logOut} = userSlice.actions;

export default userSlice.reducer;