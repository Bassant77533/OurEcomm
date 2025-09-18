import { createSlice } from '@reduxjs/toolkit'
import type { TLoading } from '../types/LoadingType'
import type { ICategoryType } from '../types/categoryType'
import { actGetCategories } from './actGetCategories'
import { isString } from '../types/guards'

interface ICategoryState {
    record : ICategoryType[] , 
    loading :  TLoading , 
    error : string | null , 

}
const initialState: ICategoryState = {
    record : [] ,
    error : null ,
    loading : "idle" , 
}

const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {
   cleanupCartegorySlice : (state)=>{
        state.record = [] 
   }
  },
  extraReducers : (builder)=>{
        builder.addCase(actGetCategories.pending , (state)=>{
            state.loading  = "pending" ; 
            state.error = null ;
        });
        builder.addCase(actGetCategories.fulfilled , (state,action)=>{
            state.loading  = "succeeded" ; 
            state.record = action.payload ;
        });
        builder.addCase(actGetCategories.rejected , (state ,action)=>{
            state.loading  = "failed" ;
            if(isString(action.payload)){
             state.error = action.payload;
           }
        });
  },
});



export default categorySlice.reducer

export  {actGetCategories} ; 

export const {cleanupCartegorySlice}  = categorySlice.actions