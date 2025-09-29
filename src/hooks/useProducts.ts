import { useAppDispatch, useAppSelector } from "../store/hook"
import { useEffect } from "react";
import { actGetProducts } from "../store/products/actGetProducts";
import { useParams } from "react-router-dom";
import { productsCleanUp } from "../store/products/productsSlice";
const useProducts = () => {
  const dispatch = useAppDispatch() ; 
  const params = useParams() ; 
  const {record,loading , error} = useAppSelector((state)=>state.product)
  const totalQuantity = useAppSelector((state)=> state.cart.items) 
  const likedlist = useAppSelector((state)=>state.wishlist.items)
  const isAuthenticated = useAppSelector((state) => state.auth.accessToken)

  useEffect(() => {
    const promise = dispatch(actGetProducts(params.prefix as string));

    return () => {
      promise.abort() ; 
      dispatch(productsCleanUp());
    };
  }, [dispatch, params]);
  return {record,loading,error,totalQuantity,likedlist,params , isAuthenticated}
}

export default useProducts
