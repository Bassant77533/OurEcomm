import { changeQuantity, removeItem,cleanCartProductsFullInfo } from "../store/cart/cartSlice";
import { useAppDispatch, useAppSelector } from "../store/hook"
import actGetProductInfo from "../store/cart/actGetProductInfo/actGetProductInfo";
import { useCallback, useEffect } from "react";
import { clearOrderStatus } from "../store/placeOrder/placeOrderSlice";

const useCart = () => {

     const dispatch = useAppDispatch() ; 
    const {items , productFullInfo , loading , error } = useAppSelector((state)=>state.cart)
    const orderStatus = useAppSelector((state)=> state.order.loading)
    const isAuthenticated = useAppSelector((state)=> state.auth.accessToken)
    useEffect(()=>{
        const promise = dispatch(actGetProductInfo())  ;
        return ()=>{
            promise.abort();
            dispatch(cleanCartProductsFullInfo())
            dispatch(clearOrderStatus())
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


  return {loading,error,products,changeQuantityHandler,removeItemHandler,isAuthenticated,orderStatus}
}

export default useCart
