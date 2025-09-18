import { configureStore } from '@reduxjs/toolkit'
import category from "../store/categories/categoriesSlice"
import product  from '../store/products/productsSlice'
import cart from "../store/cart/cartSlice"
import { combineReducers } from 'redux'
import { persistStore, persistReducer ,  FLUSH , REHYDRATE , PAUSE , PERSIST , PURGE , REGISTER } from 'redux-persist'
import storage from 'redux-persist/es/storage'
import wishlist from "../store/wishlist/wishlistSlice"

const cartConfig = {
  key: 'cart',
  storage,
  whitelist: ['items']
}
const wishlistconfig = {
  key: 'wishlist',
  storage,
  whitelist: ['items']
}
const rootRducer  = combineReducers({
    category , product ,  wishlist :persistReducer(wishlistconfig , wishlist) , cart   :persistReducer(cartConfig, cart )
  })


export const store = configureStore({
  reducer  : rootRducer , 
  middleware :(getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck : {
        ignoredActions : [FLUSH , REHYDRATE , PAUSE , PERSIST , PURGE , REGISTER ] , 
      },
    }), 
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
export const presistor  = persistStore(store)