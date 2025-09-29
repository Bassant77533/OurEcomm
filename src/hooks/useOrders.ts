import { clearOrderDetails } from "../store/placeOrder/placeOrderSlice";
import { useAppDispatch, useAppSelector } from "../store/hook"
import { useEffect, useState } from "react";
import { actGetOrderInfo } from "../store/placeOrder/act/actGetOrderInfo";
import type { IProductType } from "../store/types/productType";

export const useOrder = ()=>{

      const [showModal , setShowModal] = useState(false)
    const [orderInfo , setOrderInfo] = useState<IProductType[]>([])

    const dispatch = useAppDispatch() ; 
    const {error , loading  , placeOrder} = useAppSelector((state)=>state.order)
    useEffect(()=>{
        const promise = dispatch(actGetOrderInfo()) ; 
        return ()=>{
            promise.abort(); 
            dispatch(clearOrderDetails())
        }
    },[dispatch])

    const handleClose = ()=>{
        setShowModal(false) ; 
        setOrderInfo([])
    }
    const viewDetailsHandler = (id : number)=>{
        setShowModal(true) ; 
       const orderInfo =  placeOrder.find((el) => el.id === id )
       const orderInfoDetails = orderInfo?.products ? orderInfo?.products :  []
       setOrderInfo((prev) => [...prev ,...orderInfoDetails])
    }



    return { placeOrder, error, loading , showModal , orderInfo , viewDetailsHandler , handleClose , clearOrderDetails , actGetOrderInfo , 

    }
}