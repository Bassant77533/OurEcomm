import { createSlice } from '@reduxjs/toolkit';
import type { TLoading } from '../types/LoadingType';
import { actGetProducts } from './actGetProducts';
import type { IProductType } from '../types/productType';
import { isString } from '../types/guards';

interface IProductState {
  record: IProductType[];
  loading: TLoading;
  error: string | null;
}

const initialState: IProductState = {
  record: [],
  loading: 'idle',
  error: null,
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    productsCleanUp: (state) => {
      state.record = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(actGetProducts.pending, (state) => {
        state.loading = 'pending';
        state.error = null;
      })
      .addCase(actGetProducts.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.record = action.payload;
      })
      .addCase(actGetProducts.rejected, (state, action) => {
        state.loading = 'failed';
        if(isString(action.payload)){
            state.error = action.payload;
        }
      });
  },
});

export default productSlice.reducer;
export const { productsCleanUp } = productSlice.actions;
export { actGetProducts };
