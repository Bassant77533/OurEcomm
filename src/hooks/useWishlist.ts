import { useAppDispatch, useAppSelector } from "../store/hook"
import actGetWishlist from "../store/wishlist/act/actGetPorductDetails";
import { cleanwishlist } from "../store/wishlist/wishlistSlice";
import { useEffect } from "react"

const useWishlist = () => {
     const dispatch = useAppDispatch(); 
    const {loading , productFullInfo , error} = useAppSelector((state)=>state.wishlist)
    const  cartitems = useAppSelector((state)=> state.cart.items)
    useEffect(()=>{
        const promise = dispatch(actGetWishlist("productFullInfo"))
        return ()=>{
          promise.abort();
           dispatch( cleanwishlist())
        }
    },[dispatch])
    const records =  productFullInfo.map((el) => ({
        ...el , 
        quantity : cartitems[el.id] , 
        isLiked : true , 
    }))
  return{loading,error,records}
}

export default useWishlist
