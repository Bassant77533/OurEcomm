import { createSlice } from "@reduxjs/toolkit";
import { actLikeToggle } from "./act/actLikeToggle";
import type { IProductType } from "../types/productType";
import type { TLoading } from "../types/LoadingType";
import actGetWishlist from "./act/actGetPorductDetails";
import { isString } from "../types/guards";


interface initialStatetype {
    items : number[] , 
    productFullInfo : IProductType[] 
    error :  string  | null, 
    loading : TLoading
} 
const initialState : initialStatetype= {
    items : [] , 
    productFullInfo : [] , 
    error : null ,
    loading : "idle",
}

const wishlistSlice = createSlice({
    name : "wishlist" , 
    initialState , 
    reducers : {
        cleanwishlist : (state)=>{
            state.productFullInfo = [ ] 
        }
    },
    extraReducers: (builder) =>{
        builder.addCase(actLikeToggle.fulfilled , (state , action)=>{
            if(action.payload.type === "add"){
                state.items.push(action.payload.id)
            }else{
               state.items=  state.items.filter((el)=> el !== action.payload.id)
               state.productFullInfo =  state.productFullInfo.filter((el)=> el.id !== action.payload.id)
            }
        })
        builder.addCase(actLikeToggle.pending , (state)=>{
            state.error = null 
        })
        builder.addCase(actLikeToggle.rejected , (state , action)=>{
            if(action.payload && typeof action.payload === "string"){
                state.error = action.payload 
            }
        })
         // get wishlist items
        builder.addCase(actGetWishlist.pending, (state) => {
        state.loading = "pending";
        state.error = null;
        });
        builder.addCase(actGetWishlist.fulfilled, (state, action) => {
        state.loading = "succeeded";
        state.productFullInfo = action.payload;
        });
        builder.addCase(actGetWishlist.rejected, (state, action) => {
        state.loading = "failed";
        if(isString(action.payload)){
            state.error = action.payload;
        }
        });
    }
})

export default wishlistSlice.reducer 
export const {cleanwishlist}  = wishlistSlice.actions