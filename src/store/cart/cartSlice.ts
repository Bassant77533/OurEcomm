import {  createSlice } from "@reduxjs/toolkit";
import type {IProductType} from "../types/productType"
import  { cartItemsQuantity } from "./selectors/getItemsTotalQuantity";
import actGetProductInfo from "./actGetProductInfo/actGetProductInfo";
import type { TLoading } from "../types/LoadingType";
import { isString } from "../types/guards";

interface cartSliceState  {
    items : {[key:number]:number} ; 
    productFullInfo : IProductType [] ; 
    loading : TLoading , 
    error : string | null
}

const initialState : cartSliceState = {
    items : {} , 
    productFullInfo : [] , 
    error : null , 
    loading : "idle"
}


const cartSlice = createSlice({
    name : "cart"  , 
    initialState , 
    reducers : {
        Addtocart : (state , action)=>{
            if(state.items[action.payload]  > 0 ){
                state.items[action.payload] ++ ; 
            }else{
                state.items[action.payload] = 1 
            }
        },
        changeQuantity : (state, action)=>{
            state.items[action.payload.id] = action.payload.quantity ; 
        },
        removeItem : (state, action) =>{
            delete state.items[action.payload] 
            state.productFullInfo = state.productFullInfo.filter( (el) => el.id !== action.payload )
        },
        cleanCartProductsFullInfo : (state)=>{
            state.productFullInfo = [] 
        },
        cleanCartAfterPlacingOrder : (state)=>{
            state.productFullInfo = [] 
            state.items = []
        }
    },
    extraReducers :(builder)=>{
        builder.addCase(actGetProductInfo.pending , (state)=>{
            state.loading  = "pending" 
            state.error = null
        })
        builder.addCase(actGetProductInfo.fulfilled , (state,action)=>{
            state.loading  = "succeeded" 
            state.productFullInfo = action.payload
        })
        builder.addCase(actGetProductInfo.rejected , (state,action)=>{
            state.loading  = "failed" 
           if(isString(action.payload)){
             state.error = action.payload;
           }
        })
    }
})







export {cartItemsQuantity}
export const {cleanCartAfterPlacingOrder,Addtocart,changeQuantity , removeItem , cleanCartProductsFullInfo}= cartSlice.actions
export default cartSlice.reducer ; 