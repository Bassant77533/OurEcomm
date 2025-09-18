import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { IProductType } from "../../types/productType";
import type { RootState } from "../..";

type actGetProductInfProps = IProductType[]
const actGetProductInfo = createAsyncThunk('cart/actGetProductInfo' , async(_ , thunkAPI) => {
    const {rejectWithValue , getState , fulfillWithValue , signal } = thunkAPI ;
    const {cart} = getState() as RootState; 
    const itemsids = Object.keys(cart.items) ; 
    if(itemsids.length == 0 ){
        return fulfillWithValue([]) ;
    }
    try{
        const productssIds = itemsids.map((el)=>`id=${el}`).join("&");
        const response = await axios.get<actGetProductInfProps>(`/products?${productssIds}` , {signal}) ; 
        return response.data 
    }catch(error){
        if(axios.isAxiosError(error)){
            return rejectWithValue(error.response?.data.message || error.message)
        }
        else{
            return rejectWithValue("un expected error ")
        }
    }
} )


export default actGetProductInfo ; 