import { Button, Col, Form, Nav, Row } from 'react-bootstrap';
 import { NavLink } from 'react-router-dom';
 
export const Footer = () => {
  return (
  <div style={{backgroundColor : "black" , color : "white"  ,}} className="pt-5">
    <Row md={12} className='mx-5 align-items-center'>
      <Col md={3} className="  d-flex flex-column">
              <Nav.Link as={NavLink} to="/" className="  d-flex align-items-center gap-1 mb-0 fs-4 fw-bold">
              <span>Our</span>
              <span className="blue-bg text-white p-1 rounded-2">Ecom</span>
            </Nav.Link>
              <p className='mt-2'>
                Our e-commerce store offers premium products online with fast delivery worldwide. Because customers value trust, we provide secure payments, excellent support, and exclusive deals! 
            </p>
            
      </Col>
      <Col md={3} className="  d-flex flex-column">
            <h5 style={{color : "#0dcaf0"}}>Quick Links</h5>
            <Nav.Link as={NavLink} to="/" >Home</Nav.Link>
            <Nav.Link as={NavLink} to="categories">Shop</Nav.Link>
            <Nav.Link as ={NavLink} to="about-us">On Sale</Nav.Link>
            <Nav.Link as ={NavLink} to="about-us">New Arrivals</Nav.Link>
            <Nav.Link as ={NavLink} to="about-us">Brands</Nav.Link>
            
      </Col>
      <Col md={3} className="  d-flex flex-column">
            <h5 style={{color : "#0dcaf0"}}>Shop Now</h5>
            <Nav.Link as={NavLink} to="/categories/products/men" >Men</Nav.Link>
            <Nav.Link as={NavLink} to="/categories/products/women">Women</Nav.Link>
            <Nav.Link as ={NavLink} to="/categories/products/kids">Kids</Nav.Link>
            <Nav.Link as ={NavLink} to="/categories/products/baby">Baby</Nav.Link>
            <Nav.Link as ={NavLink} to="/categories/products/sport">Sport</Nav.Link>
            
      </Col>
      <Col md={3} className="  ">
            <h5 style={{color : "#0dcaf0"}}>Subscribe</h5>
            <Form >
              <Form.Group className='d-flex bg-white rounded-3 overflow-hidden'>
                <Form.Control type='text' placeholder='Enter Your Email ' className='rounded-0'>

                </Form.Control>
                <Button type="submit" className='bg-info border-0 rounded-0'>Subscribe</Button>
              </Form.Group>
            </Form>
      </Col>
    </Row>
    <p   className='text-center'> 
    &copy; 2025 Our Ecom , All rights reserved.
    </p>
   </div>
  )
}
