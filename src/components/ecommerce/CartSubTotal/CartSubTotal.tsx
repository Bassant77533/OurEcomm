import type { IProductType } from "../../../store/types/productType";

type CartSubTotalporps =  {products : IProductType []}
const CartSubTotal = ({products} :CartSubTotalporps ) => {
    const totalPrice = 
        products.reduce((acc, el)=>
        {
        const quantity = el.quantity
        if( quantity && typeof quantity === "number" ){
          return  acc = acc + el.price * quantity
        }else{
            return acc 
        }
        }
        , 0  )
  
  return (
    <div className="d-flex justify-content-between py-4">
      <div> Subtotal : </div>
      <div> {totalPrice} EGP </div>
    </div>
  )
}

export default CartSubTotal
