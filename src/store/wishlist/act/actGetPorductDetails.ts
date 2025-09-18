import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { IProductType } from "../../types/productType";
import { isAxiosErrorHandler } from "../../../utils/isAxiosErrorHandler";


type TResponse = IProductType[];

const actGetWishlist = createAsyncThunk(
  "wishlist/actGetWishlist",
  async (_, thunkAPI) => {
    const { rejectWithValue, fulfillWithValue , signal} = thunkAPI;

    try {
      const userWishlist = await axios.get<{ id : number }[]>(
        "/wishlist?userId=1" , 
        {signal}
      );

      if (!userWishlist.data.length) {
        return fulfillWithValue([]);
      }

      const concatenatedItemsId = userWishlist.data
        .map((el) => `id=${el.id}`)
        .join("&");

      const response = await axios.get<TResponse>(
        `/products?${concatenatedItemsId}`
      );
      return response.data;
    } catch (error) {
      return rejectWithValue (isAxiosErrorHandler(error))
    }
  }
);

export default actGetWishlist;