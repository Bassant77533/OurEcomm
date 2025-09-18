import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from "axios"
import type {ICategoryType} from "../types/categoryType"
import { isAxiosErrorHandler } from '../../utils/isAxiosErrorHandler';

type TResponse = ICategoryType[] ; 
export const actGetCategories = createAsyncThunk( 'category/actGetCategories',async(_,thunkAPI)=>{
    const {rejectWithValue , signal} = thunkAPI ; 
    try{
        const response = await axios.get<TResponse>("/categories" , {signal}) 
        return response.data
    }catch(error){
        return rejectWithValue (isAxiosErrorHandler(error))
    }
})

