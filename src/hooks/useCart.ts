import { changeQuantity, removeItem,cleanCartProductsFullInfo } from "../store/cart/cartSlice";
import { useAppDispatch, useAppSelector } from "../store/hook"
import actGetProductInfo from "../store/cart/actGetProductInfo/actGetProductInfo";
import { useCallback, useEffect } from "react";

const useCart = () => {

     const dispatch = useAppDispatch() ; 
    const {items , productFullInfo , loading , error } = useAppSelector((state)=>state.cart)
    useEffect(()=>{
        const promise = dispatch(actGetProductInfo())  ;
        return ()=>{
            promise.abort();
            dispatch(cleanCartProductsFullInfo())
        }
    },[dispatch])
    const products = productFullInfo.map((el)=>({
        ...el , 
        quantity : items[el.id] , 
    }))

    const changeQuantityHandler = useCallback( (id:number , quantity:number)=>{
        dispatch(changeQuantity({id,quantity}))
    },[dispatch])

    const removeItemHandler = useCallback((id:number)=>{
        dispatch(removeItem(id))
    },[dispatch])


  return {loading,error,products,changeQuantityHandler,removeItemHandler}
}

export default useCart
