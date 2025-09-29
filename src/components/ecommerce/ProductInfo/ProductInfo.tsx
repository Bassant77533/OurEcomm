

import  styles from "./styles.module.css"


type TProductInfoProps = {
    img : string , 
    price : number  , 
    children ?: React.ReactNode , 
    title : string , 
    direction ?: "row" | "column"
    style ?: React.CSSProperties
    quantity ?: number ,  
}

 const ProductInfo = ({img , children , title , price ,direction , style , quantity}: TProductInfoProps) => {
  return (
     <div className= {`${styles[`product-${direction}`]}`} style={style}>
        <div className= {`${styles[`productImg-${direction}`]}`} >
          <img
                src = {img}
                alt={title}
          />
        </div>
        <div className=  {`${styles[`productInfo-${direction}`]}`}  >
          <h2> {title} </h2>
          <h3>{price} EGP</h3>
            {children}
             {
          quantity && (
         <div>
           <h3> Quantity : {quantity}</h3>
          <h3> Total Price : {quantity * price}</h3>
         </div>
        )
        
        }
         </div>
       
    </div>
  )
}

export default ProductInfo
