import CartItemList from "../components/ecommerce/CartItemList/CartItemList"
import CartSubTotal from "../components/ecommerce/CartSubTotal/CartSubTotal"
import { Loading } from "../components/feedback/Loading/Loading";
import LottiHandler from "../components/feedback/LottiHandler";
import useCart from "../hooks/useCart";


const Cart = () => {
    const {loading , error ,  products , changeQuantityHandler,removeItemHandler,isAuthenticated,orderStatus} = useCart()
   
    return (
    <div>
    <Loading loading={loading} error={error} type="cart">
          {
            products.length ? 
          <>
              <CartItemList products={products} 
            changeQuantityHandler={changeQuantityHandler}
            removeItemHandler = {removeItemHandler}
            />
            <CartSubTotal isAuthenticated={isAuthenticated} products={products}/> </>
            : orderStatus === "succeeded" ? <LottiHandler type="success" message="order was placed successfully"/> 
            : <LottiHandler type="empty" message="Your cart is empty"/>
          }
    </Loading>
    </div>
)
}

export default Cart
