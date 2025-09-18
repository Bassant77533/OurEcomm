import { Form, Button } from "react-bootstrap";
import styles from "./styles.module.css";
import type { IProductType } from "../../../store/types/productType";
import { memo, type ChangeEvent } from "react";

const { cartItem, product, productImg, productInfo, cartItemSelection } =
  styles;

type cartItemProps = IProductType &{removeItemHandler : (id : number) => void } &  {changeQuantityHandler : (id:number , qunatity : number) =>  void} 
const CartItem = memo(({ id  , title , img , price , quantity, max ,removeItemHandler ,changeQuantityHandler} :cartItemProps) => {
    const changeQuantity = (event : ChangeEvent<HTMLSelectElement>)=>{
        const quantity = +event.target.value ; 
        changeQuantityHandler( id , quantity )
    }
    const maxQuantity = Array(max).fill(0).map((_,idx)=>{
        const quantity  = ++idx ; 
        return (
             <option key={quantity} value={quantity}>{quantity}</option>
        )
       
    })
  return (
    <div className={cartItem}>
      <div className={product}>
        <div className={productImg}>
          <img
                src = {img}
                alt={title}
          />
        </div>
        <div className={productInfo}>
          <h2>test</h2>
          <h3>{price} EGP</h3>
          <Button
            onClick={()=>removeItemHandler(id)}
            variant="secondary"
            style={{ color: "white" }}
            className="mt-auto"
          >
            Remove
          </Button>
        </div>
      </div>

      <div className={cartItemSelection}>
        <span className="d-block mb-1">Quantity</span>
        <Form.Select onChange={changeQuantity} value={quantity} aria-label="Default select example">
            {maxQuantity}
        </Form.Select>
      </div>
    </div>
  );
});

export default CartItem;