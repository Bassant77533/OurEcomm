import { Button, Modal, Spinner } from "react-bootstrap";
import type { IProductType } from "../../../store/types/productType";
import { useAppDispatch } from "../../../store/hook";
import { useState } from "react";
import { actPlaceOrder } from "../../../store/placeOrder/act/actPlaceOrder";
import { cleanCartAfterPlacingOrder } from "../../../store/cart/cartSlice";

type CartSubTotalporps =  {products : IProductType [] ,isAuthenticated : string | null}
const CartSubTotal = ({products , isAuthenticated} :CartSubTotalporps ) => {
    const [showModal  , setShowModal ] = useState(false) ; 
    const [loading  ,setLoading] = useState("idle") ;
    const [error ,setError] = useState(null) ; 
    const dispatch = useAppDispatch() ; 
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
    const handleClose = ()=>{
      setShowModal(!showModal)
      setError(null)
    }
    const handleSubmit = ()=>{
      setLoading("pending");
      dispatch(actPlaceOrder(totalPrice)).unwrap().then(()=>{
        handleClose() 
        setLoading("succeeded")
        dispatch(cleanCartAfterPlacingOrder()) ; 
      }).catch(
       (error) =>{
        setError(error) ; 
       } 
      ).finally(
        ()=>{
          setLoading("false")
        }
      )
    }
  
  return (
    <>
    
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title >Check Out</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are You Sure You Want To Place The Order !

        <div> {totalPrice} EGP
        </div>
        {error && loading == "false" ? <p style={{color : "red"}}>{error}</p> : ""}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" color="white" onClick={handleClose}>
            Close
          </Button>
          <Button variant="info"  className="text-white" onClick={handleSubmit}>
           {
            loading === "pending" ? <Spinner size="sm" animation="border" >Loading ... </Spinner> : " Check Out"
           } 
          </Button>
        </Modal.Footer>
      </Modal>

      
    <div className="d-flex justify-content-between py-4">
      <div className="fs-4"> Subtotal : </div>
      <div className="fs-4"> {totalPrice} EGP
      </div>
    </div>
      {
        isAuthenticated &&
        <Button variant="info" style={{color : "white"}} className="fs-6 my-4 py-3 px-5 mx-auto  d-block " onClick={handleClose}>Place Order</Button>
      }
      </>
  )
}

export default CartSubTotal
