import { createAsyncThunk } from "@reduxjs/toolkit";
import axios, { isAxiosError } from "axios";
import type { RootState } from "../..";



const actPlaceOrder = createAsyncThunk("placeOrder/actPlaceOrder" , async(subtotal : number , thunkAPI) =>{
    const {rejectWithValue , getState} = thunkAPI ; 
    const {auth , cart }=  getState() as RootState ; 
    
     try {
        const response = await axios.post("/orders" , {
            userId : auth.user?.id , 
            products : cart.productFullInfo.map((el)=>  ({  img : el.img,title : el.title,  id : el.id , price : el.price ,quantity : cart.items[el.id]  })  ), 
            subtotal 
        }) ; 
        return response.data 
    } catch (error) {
        rejectWithValue(isAxiosError(error))
    }
})

export {actPlaceOrder}