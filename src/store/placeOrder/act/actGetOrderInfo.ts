import { createAsyncThunk } from "@reduxjs/toolkit";
import { isAxiosErrorHandler } from "../../../utils/isAxiosErrorHandler";
import type { RootState } from "../..";
import axios from "axios";
import type { order } from "../../types/PlaceOrder";


type orderType  =  order[] 

const actGetOrderInfo = createAsyncThunk("placeOrder/actGetOrderInfo"  ,async(_ , thunkAPI) =>{
    const {signal , getState , rejectWithValue} = thunkAPI ;
    try {
        const {auth} = getState() as RootState ; 
        const userId = auth.user?.id ; 

        const res = await axios.get<orderType>(`/orders?userId=${userId}` , {
            signal
        })
        return res.data
    } catch (error) {
      return  rejectWithValue( isAxiosErrorHandler(error)) ; 
    }

})

export  {actGetOrderInfo}