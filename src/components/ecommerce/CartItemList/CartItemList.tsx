import type { IProductType } from "../../../store/types/productType"
import CartItem from "../Cartitem/Cartitem"


type CartItemProps = {products : IProductType[] , 
    changeQuantityHandler : (id:number , qunatity : number) =>  void
    removeItemHandler : (id : number) => void 
} 
const CartItemList = ({products ,  changeQuantityHandler , removeItemHandler }  :CartItemProps ) => {
    const render = products.map((el)=> <CartItem  key={el.id} {...el} removeItemHandler={removeItemHandler} changeQuantityHandler={changeQuantityHandler} />)
return (
    <div>
        {render}
    </div>
)
}

export default CartItemList
