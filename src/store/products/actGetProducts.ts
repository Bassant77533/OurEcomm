import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import type { IProductType } from '../types/productType';
import { isAxiosErrorHandler } from '../../utils/isAxiosErrorHandler';

type TResponse = IProductType[];

export const actGetProducts = createAsyncThunk(
  'product/actGetProducts',
  async (payload: string, thunkAPI) => {
    const { rejectWithValue , signal } = thunkAPI;

    try {
      const response = await axios.get<TResponse>(`/products?cat_prefix=${payload}` , {signal});
      return response.data;
    } catch (error) {
       return rejectWithValue (isAxiosErrorHandler(error))
    }
  }
);
