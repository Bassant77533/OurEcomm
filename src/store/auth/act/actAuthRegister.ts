import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { isAxiosErrorHandler } from "../../../utils/isAxiosErrorHandler";


type TFormData = {
    firstname : string , 
    lastname : string , 
    password : string , 
    email : string 
}

const  actAuthRegister = createAsyncThunk("auth/actAuthRegister" , async( data : TFormData ,thunkAPI ) =>{
    const {rejectWithValue} = thunkAPI ;
    try {
        const response  = await axios.post("/register" , data) ; 
        return response.data ; 
    } catch (error) {
      return rejectWithValue (isAxiosErrorHandler(error))
    } 
})

export default actAuthRegister