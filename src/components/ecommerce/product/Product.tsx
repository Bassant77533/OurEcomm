import { Button, Modal, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import type { IProductType } from "../../../store/types/productType";
import Liked from "../../../assets/svg/like.svg?react"
import LikedFill from "../../../assets/svg/like-fill.svg?react"
import { useAppDispatch } from "../../../store/hook";
import { Addtocart } from "../../../store/cart/cartSlice";
import { useEffect, useState } from "react";
import { actLikeToggle } from "../../../store/wishlist/act/actLikeToggle";
import ProductInfo from "../ProductInfo/ProductInfo";
const Product = ( {title , price , img , id , max , quantity , isLiked ,isAuthenticated} : IProductType ) => {
  const {  wishlistBtn } = styles;
 const [showModal , setShowModal] = useState(false)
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
  if(isAuthenticated){
      if(!loading){
    setloading(true)  ; 
  dispatch(actLikeToggle(id)).unwrap().then(()=>{
    setloading(false)  ; 
  }); 
  }
  }else{
    setShowModal(true)
  }
 }
 
  return (
    <>
      <Modal show={showModal} onHide={()=>setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Sorry</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <p>You Must login first .</p>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="danger" onClick={()=>setShowModal(false)}>Close</Button>
        </Modal.Footer>
      </Modal>
     <ProductInfo title={title} price={price} img={img}  direction="row">
      <div className={wishlistBtn} onClick={likeToggleHandler}>
        
        {loading ? 
        ( <Spinner animation="border" size="sm" />)
        :(isLiked ?
        ( <LikedFill/>) : 
        (<Liked/>) ) }
      </div>
    
      <h3>{remainingQuantity ? ` ${remainingQuantity} item(s) left ` :   `You have reached the limit `}</h3>
      <Button disabled = {disablebtn ||limit } onClick={()=> AddtocartHandler()} variant="info" style={{ width :"100%" ,color: "white" }}>
        <>  {disablebtn ? <><Spinner animation="border" size="sm" /> loading...</> : "Add to cart" } </> 
      </Button>
    </ProductInfo>
    </>
  );
};

export default Product;