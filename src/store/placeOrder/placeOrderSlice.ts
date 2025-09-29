import { createSlice } from "@reduxjs/toolkit";
import type { TLoading } from "../types/LoadingType";
import type { order } from "../types/PlaceOrder";
import { actPlaceOrder } from "./act/actPlaceOrder";
import { isString } from "../types/guards";
import { actGetOrderInfo } from "./act/actGetOrderInfo";



interface IPlaceOrderState {
    loading : TLoading , 
    error : null | string , 
    placeOrder : order[]    

}

const initialState :IPlaceOrderState= {
    loading : "idle" , 
    error : null , 
    placeOrder : [] 

}

const placeOrderSlice = createSlice({
    name : "placeOrder" , 
    initialState , 
    reducers : {
        clearOrderStatus : (state)=>{
            state.loading = "idle"
        }
        ,clearOrderDetails : (state)=>{
            state.loading = "idle"  ; 
            state.placeOrder = []  ; 
        },
    } ,
    extraReducers : (builder)=>{
        builder.addCase(actPlaceOrder.pending , (state)=>{
            state.loading = "pending" ; 
            state.error = null
        })
        builder.addCase(actPlaceOrder.fulfilled , (state)=>{
            state.loading = "succeeded" ; 

        })
        builder.addCase(actPlaceOrder.rejected , (state , action)=>{
            state.loading = "pending" ; 
            if(isString(action.payload)){
                state.error = action.payload
            }
        })
        //get order info 
        builder.addCase(actGetOrderInfo.pending , (state)=>{
            state.loading = "pending" ; 
            state.error = null
        })
        builder.addCase(actGetOrderInfo.fulfilled , (state , action)=>{
            state.loading = "succeeded" ; 
            state.placeOrder  = action.payload
        })
        builder.addCase(actGetOrderInfo.rejected , (state , action)=>{
            state.loading = "pending" ; 
            if(isString(action.payload)){
                state.error = action.payload
            }
        })
    }
})

export default placeOrderSlice.reducer
export const  {clearOrderStatus , clearOrderDetails} = placeOrderSlice.actions 