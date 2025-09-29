import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { isAxiosErrorHandler } from "../../../utils/isAxiosErrorHandler";


type TFormData = {
    email : string 
    password : string , 
}

type TResponse = {
    accessToken : string , 
    user : {
        firstname : string , 
        lastname : string , 
        email : string , 
        id : number 
    }
}

const  actAuthLogin = createAsyncThunk("auth/actAuthLogin" , async( data : TFormData ,thunkAPI ) =>{
    const {rejectWithValue} = thunkAPI ;
    try {
        const response  = await axios.post<TResponse>("/login" , data) ; 
        console.log(response.data)
        return response.data ; 
    } catch (error) {
      return rejectWithValue (isAxiosErrorHandler(error))
    } 
})

export default actAuthLogin