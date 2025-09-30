import { Col, ListGroup, Row } from "react-bootstrap"
import { NavLink, Outlet } from "react-router-dom"
import  "../ProfileLayout/styles.module.css"
const ProfileLayout = () => {
  return (
    <Row className="  ">
        <Col md={3}>
            <ListGroup as="ul">
            <ListGroup.Item as= {NavLink}   to={"/profile"} end >
                Account Info
            </ListGroup.Item>
            <ListGroup.Item as={NavLink} to={"/profile/orders"}>
                Orders 
            </ListGroup.Item>
            </ListGroup>
        </Col>
        <Col>
        <Outlet/>
        </Col>
    </Row>
  )
}

export default ProfileLayout
