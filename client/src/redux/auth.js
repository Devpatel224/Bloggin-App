import { createAsyncThunk , createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const initialState = {
    user : null,
    isLoading : true,
    isAuthenticated : false
}

const API_URL = "http://localhost:3000/admin"

export const loginAdmin = createAsyncThunk("admin/login",async(sendData , {rejectWithValue})=>{
    try{
        const res = await axios.post(`${API_URL}/login`,sendData,{
            withCredentials : true
        });

         return res.data;
    }catch(error){
        return rejectWithValue(
        error.response?.data?.message || "Registration Failed"
      );
    }
})

export const checkAdmin = createAsyncThunk("admin/check-auth",async(_ ,{rejectWithValue})=>{
    try{
        const res = await axios.get(`${API_URL}/check-auth`,{
            withCredentials : true
        });
        
         
         return res.data;
    }catch(error){
        return rejectWithValue(
        error.response?.data?.message || "Registration Failed"
      );
    }}
)

export const logoutAdmin = createAsyncThunk("admin/logout",async(_ , {rejectWithValue})=>{
    try{
        const res = await axios.post(`${API_URL}/logout`,{},{
            withCredentials : true
        });

         return res.data;
    }catch(error){
        return rejectWithValue(
        error.response?.data?.message || "Registration Failed"
      );
    }
})



const authSlice = createSlice({
    name : "auth",
    initialState,
    reducers : {},
    extraReducers : (builder)=>{
        builder
        .addCase(loginAdmin.pending,(state)=>{
            state.isLoading = true
        })
        .addCase(loginAdmin.fulfilled,(state,action)=>{
            state.isLoading = false
            state.user = action.payload.user
            state.isAuthenticated = true
        })
        .addCase(loginAdmin.rejected,(state)=>{
            state.isLoading = false
            state.user = null,
            state.isAuthenticated = false
        })

        .addCase(checkAdmin.pending,(state)=>{
            state.isLoading = true
        })
        .addCase(checkAdmin.fulfilled,(state,action)=>{
            state.isLoading = false
            state.user = action.payload.user
            state.isAuthenticated = true
        })
        .addCase(checkAdmin.rejected,(state)=>{
            state.isLoading = false
            state.user = null,
            state.isAuthenticated = false
        })

        .addCase(logoutAdmin.pending,(state)=>{
            state.isLoading = true
        })
        .addCase(logoutAdmin.fulfilled,(state)=>{
            state.isLoading = false
            state.user = null
            state.isAuthenticated = false
        })
        .addCase(logoutAdmin.rejected,(state)=>{
            state.isLoading = false
        })

    }
})

export default authSlice.reducer;