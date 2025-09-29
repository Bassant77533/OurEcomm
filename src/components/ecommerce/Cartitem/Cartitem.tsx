import { Form, Button } from "react-bootstrap";
import styles from "./styles.module.css";
import type { IProductType } from "../../../store/types/productType";
import { memo, type ChangeEvent } from "react";
import ProductInfo from "../ProductInfo/ProductInfo";

const { cartItem, cartItemSelection } =
  styles;

type cartItemProps = IProductType &{removeItemHandler : (id : number) => void } &  {changeQuantityHandler : (id:number , qunatity : number) =>  void} 
const CartItem = memo(({  id  , title , img , price , quantity, max ,removeItemHandler ,changeQuantityHandler} :cartItemProps) => {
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
          <ProductInfo direction={"column"} img={img} price={price} title={title}>
          <Button
            onClick={()=>removeItemHandler(id)}
            variant="secondary"
            style={{ color: "white" }}
            className="mt-auto"
          >
            Remove
          </Button>
        </ProductInfo>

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