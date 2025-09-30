// import { Heading } from "../components/common/Heading "
import { useNavigate } from "react-router-dom";
import landing from "../../src/assets/millennial-fashion-couple-white-studio.png"
import { Col, Row } from "react-bootstrap"
 const Home = () => {
  const navigate = useNavigate()
  return (
     <>
     <div className="d-flex align-items-center ">
      <div>
        <h1>Find Clothes that matches your style</h1>
        <p className="text-secondary">Our e-commerce store offers premium products online with fast delivery worldwide. Because customers value trust, we provide secure payments, excellent support, and exclusive deals! Shop confidently, discover amazing collections, and enjoy seamless shopping satisfaction today!</p>
        <button  className="bg-black rounded-5 text-white px-5 py-2" onClick={()=> navigate( '/categories')}>Shop Now</button>

        <div>
          <ul className=" list-unstyled text-center d-flex gap-4 mt-5">
            <li className="">
              <h2>2000+</h2>
              <p className="text-secondary">International Brands</p>
            </li>
            <li className="">
              <h2>4000+</h2>
              <p className="text-secondary">Hight Quality Products</p>
            </li>
            <li className="">
              <h2>30000+</h2>
              <p className="text-secondary">Happy Customers</p>
            </li>
          </ul>
        </div>
      </div>
      <div><img src={landing} className="" style={{maxWidth : "100%"}}/></div>
      
    </div>
    <Row className="text-center align-items-center bg-white text-black py-4   " style={{ maxWidth : "100%" , margin : "auto", left : "0%" , right : "0%"}}>
      <Col> <h2 className="fw-bold" style={{ fontFamily: "Didot, serif", letterSpacing: "2px" }}>Prada</h2> </Col>
      <Col> <h2 className="fw-bold" style={{ fontFamily: "Georgia, serif", letterSpacing: "1px" }}>Gucci</h2> </Col>
      <Col> <h2 className="fw-bold" style={{ fontFamily: "Helvetica, Arial, sans-serif", letterSpacing: "1px" }}>Calvin Klein</h2> </Col>
      <Col> <h2 className="fw-bold" style={{ fontFamily: "Futura, sans-serif", letterSpacing: "2px" }}>Zara</h2> </Col>
    </Row>


     </>
  )
}

export default Home;