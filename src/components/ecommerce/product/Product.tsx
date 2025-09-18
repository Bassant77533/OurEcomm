import { Button, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import type { IProductType } from "../../../store/types/productType";
import Liked from "../../../assets/svg/like.svg?react"
import LikedFill from "../../../assets/svg/like-fill.svg?react"
import { useAppDispatch } from "../../../store/hook";
import { Addtocart } from "../../../store/cart/cartSlice";
import { useEffect, useState } from "react";
import { actLikeToggle } from "../../../store/wishlist/act/actLikeToggle";
const Product = ( {title , price , img , id , max , quantity , isLiked} : IProductType ) => {
  const { product, productImg, wishlistBtn } = styles;

  const [disablebtn , setdisablebtn] = useState(false) ; 
  const dispatch = useAppDispatch() ; 
  const [loading , setloading] = useState(false) ; 
  
  const remainingQuantity = max  - (quantity ?? 0 ) ; 
  const limit = remainingQuantity > 0 ? false : true ; 
  useEffect(()=>{
    if(!disablebtn){
      return  
    }
    setdisablebtn(true) ; 
    const debounce = setTimeout(() => {
      setdisablebtn(false) ; 
    }, 300);
    return ()=>{clearTimeout(debounce)}


  } , [disablebtn])
 
  const AddtocartHandler = ()=>{
    dispatch(Addtocart( id));
    setdisablebtn((prev) => !prev ) ; 
    
  } 
 const likeToggleHandler  = ()=>{
  if(!loading){
    setloading(true)  ; 
  dispatch(actLikeToggle(id)).unwrap().then(()=>{
    setloading(false)  ; 
  }); 
  }

  
 }
 
  return (
    <div className={product}>
      <div className={wishlistBtn} onClick={likeToggleHandler}>
        {loading ? 
        ( <Spinner animation="border" size="sm" />)
        :(isLiked ?
        ( <LikedFill/>) : 
        (<Liked/>) ) }
      </div>
      <div className={productImg}>
        <img
          src={img}
          alt=""
        />
      </div>
      <h2 title={title}>{title}</h2>
      <h3>{price} EGP</h3>
      <h3>{remainingQuantity ? `you have ${remainingQuantity} items left ` :   `You have reached the limit `}</h3>
      <Button disabled = {disablebtn ||limit } onClick={()=> AddtocartHandler()} variant="info" style={{ color: "white" }}>
        <>  {disablebtn ? <><Spinner animation="border" size="sm" /> loading...</> : "Add to cart" } </> 
      </Button>
    </div>
  );
};

export default Product;