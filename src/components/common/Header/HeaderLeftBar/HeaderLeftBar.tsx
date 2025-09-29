import CartLogo from '@assets/svg/cart.svg?react';
import Wishlist from '@assets/svg/wishlist.svg?react';
import {  useAppSelector } from '../../../../store/hook';
import { cartItemsQuantity } from '../../../../store/cart/cartSlice';
import HeaderCounter from '.././HeaderCounter/HeaderCounter';
 

const HeaderLeftBar = () => {
    const wishlisttotalQuantity = useAppSelector((state)=>state.wishlist.items.length);
    const carttotalQuantity = useAppSelector(cartItemsQuantity);
   
  return (
    <>
       <HeaderCounter title='cart' page='/cart' totalQuantity={carttotalQuantity} svgIcon={<CartLogo title='cart'/>} /> | 
        <HeaderCounter title='wishlist' page='/wishlist' totalQuantity={wishlisttotalQuantity} svgIcon={<Wishlist title='wishlist'/>}/>
    </>
  )
}

export default HeaderLeftBar
