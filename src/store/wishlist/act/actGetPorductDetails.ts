import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { IProductType } from "../../types/productType";
import { isAxiosErrorHandler } from "../../../utils/isAxiosErrorHandler";
import type { RootState } from "../..";


type TResponse = IProductType[];
type TDtype = "ProductId"  | "productFullInfo"
const actGetWishlist = createAsyncThunk(
  "wishlist/actGetWishlist",
  async (TDtype : TDtype, thunkAPI) => {
    const { rejectWithValue , signal , getState} = thunkAPI;
    const {auth} = getState() as RootState ; 
    
    try {
      const userWishlist = await axios.get<{ id : number }[]>(
        `/wishlist?userId=${auth.user?.id}`, 
        {signal}
      );

      if (!userWishlist.data.length) {
        return {data : [ ] , dataType : "productFullInfo"}
      }


      if(TDtype === "ProductId") {
        const concatenatedItemsId = userWishlist.data.map((el) =>  el.id )
        return {data : concatenatedItemsId , dataType : "productId"}
      }else{
        const concatenatedItemsId = userWishlist.data
        .map((el) => `id=${el.id}`)
        .join("&");

        const response = await axios.get<TResponse>(
          `/products?${concatenatedItemsId}`
        );
        return{ data : response.data , dataType : "productFullInfo"};

      }

      
    } catch (error) {
      return rejectWithValue (isAxiosErrorHandler(error))
    }
  }
);

export default actGetWishlist;