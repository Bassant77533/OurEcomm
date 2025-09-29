import { Button, Modal, Table } from "react-bootstrap"
import { Loading } from "../components/feedback/Loading/Loading";
import ProductInfo from "../components/ecommerce/ProductInfo/ProductInfo";
import  { useOrder } from "../hooks/useOrders";

const Orders = () => {
  const  {  placeOrder,error, loading , showModal , orderInfo , viewDetailsHandler , handleClose  
  }= useOrder()
  return (
<>
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            {
                orderInfo.map((el)=> <ProductInfo  key={el.id} title={el.title} img={el.img}
                quantity={el.quantity} price={el.price}  direction="column"
                 />)
            }
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

     <Loading  loading = {loading} error={error} type="table">
        <Table striped bordered hover>
      <thead>
        <tr>
          <th>Order no </th>
          <th>Order items</th>
          <th>Total Price</th>
        </tr>
      </thead>
      <tbody>
        {placeOrder.map((el)=>
        <tr key={el.id}>
        <td>{el.id}</td>
        <td>{el.products.length} {" / "} <span style={{cursor : "pointer" , textDecoration : "underline"}} onClick={()=>{viewDetailsHandler(el.id)}} >order details</span></td>
        <td>{el.subtotal.toFixed(2)}</td>
        </tr> 
        
        ) }
      </tbody>
    </Table>
     </Loading>
     </>
  )
}

export default Orders
