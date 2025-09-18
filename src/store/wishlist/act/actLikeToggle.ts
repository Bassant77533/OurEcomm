import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios"
import { isAxiosErrorHandler } from "../../../utils/isAxiosErrorHandler";



export const actLikeToggle = createAsyncThunk ("wishlist/actLikeToggle" , async ( id : number , thunkAPI) => {
    const {rejectWithValue} = thunkAPI ; 
    try {
        const likeditem  = await axios.get(`/wishlist?id=${id}&userId=1`);  
        if(likeditem.data.length > 0 ){
            await axios.delete(`/wishlist/${likeditem.data[0].id}`)
            return { type : "remove" , id } ; 
        }else{
            await axios.post("/wishlist" , {userid : 1 , id : id})
            return {type : "add" , id }
        }   
    } catch(error){
         return rejectWithValue (isAxiosErrorHandler(error))
    }
})

