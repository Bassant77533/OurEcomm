import { createSlice } from "@reduxjs/toolkit";
import type { TLoading } from "../types/LoadingType";
import actAuthRegister from "./act/actAuthRegister";
import actAuthLogin from "./act/actAuthLogin";
import { isString } from "../types/guards";

type IAuthState = {
    user : {
        firstname  : string , 
        lastname : string , 
        email : string , 
        id: number ;
    } | null, 
    loading : TLoading , 
    error : null | string , 
    accessToken  : string | null , 
} 

const initialState  : IAuthState = {
    error : null , 
    loading : "idle" , 
    accessToken : null,
    user : null
} 
const authSlice  = createSlice({
    name : "auth" , 
    initialState , 
    reducers :  {
        resetUI : (state)=>{
            state.loading = "idle" ;
            state.error = null ; 
        }  , 
        logOut : (state) =>{
            state.user = null  ; 
            state.accessToken = null ;  
        }
    },  
    extraReducers : (builder)=>{
        //register
        builder.addCase(actAuthRegister.pending , (state )=>{
            state.loading  = "pending"  ; 
            state.error = null ; 
        })
        builder.addCase(actAuthRegister.fulfilled , (state  )=>{
            state.loading = "succeeded"  ; 
        })
        builder.addCase(actAuthRegister.rejected , (state , action )=>{
            if(isString(action.payload)){
                state.error = action.payload ; 
            }
            state.loading = "failed"
        })
        //login
        builder.addCase(actAuthLogin.pending , (state )=>{
            state.loading  = "pending"  ; 
            state.error = null ; 
        })
        builder.addCase(actAuthLogin.fulfilled , (state , action  )=>{
            state.loading = "succeeded"  ; 
            state.accessToken = action.payload.accessToken ; 
            state.user = action.payload.user
        })
        builder.addCase(actAuthLogin.rejected , (state , action )=>{
            if(isString(action.payload)){
                state.error = action.payload ; 
            }
            state.loading = "failed"
        })
    }
})

export default authSlice.reducer ; 

export  const {resetUI , logOut} = authSlice.actions ; 