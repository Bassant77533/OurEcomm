
import styles from './styles.module.css'
import { Badge, Container, Nav, Navbar, NavDropdown } from 'react-bootstrap'
import { NavLink } from 'react-router-dom';
import { useAppDispatch , useAppSelector } from '../../../store/hook';
import HeaderLeftBar from './HeaderLeftBar/HeaderLeftBar';
import { logOut } from '../../../store/auth/authSlice';
import actGetWishlist from '../../../store/wishlist/act/actGetPorductDetails';
import { useEffect } from 'react';

const {headerContainer , headerLogo} = styles ; 
export const Header = () => {
  const {accessToken , user } = useAppSelector((state) => state.auth)
  const dispatch = useAppDispatch()
  useEffect(() => {
  if (accessToken) {
    dispatch(actGetWishlist("ProductId"));
  }
}, [dispatch, accessToken]);
  return (
    <header>
    <div className={headerContainer}>
            <h1 className={headerLogo}><span>Our </span><Badge bg='info'>Ecom</Badge></h1>
             <div className='d-flex gap-2'>
              <HeaderLeftBar/>
             </div>
    </div>
   
     <Navbar expand="lg"
    className="bg-body-tertiary"
    bg='dark'
    data-bs-theme = "dark"
    >
      <Container>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" >Home</Nav.Link>
            <Nav.Link as={NavLink} to="categories">Categories</Nav.Link>
            <Nav.Link as ={NavLink} to="about-us">About</Nav.Link>
            
          </Nav>
      

          {!accessToken ? 
          <>
            <Nav className="">
            <Nav.Link as={NavLink} to="login">Login</Nav.Link>
            <Nav.Link as={NavLink} to="register">Register</Nav.Link>
          </Nav>
          </> 
          
          : 
          (<><NavDropdown
              id="basic-nav-dropdown"
              title={`Welcome ${user?.firstname} ${user?.lastname}`}
            >
              <NavDropdown.Item href="#action/3.1" as={NavLink} to={"/profile"} end>profile</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2" as={NavLink} to={"/profile/orders"} end>
               orders 
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4" as={NavLink} to={"/"} onClick={()=>dispatch(logOut())}>
                logout
              </NavDropdown.Item>
            </NavDropdown> </>)}
         

            
        </Navbar.Collapse>

       
      </Container>
    </Navbar>
    </header>
  )
}
