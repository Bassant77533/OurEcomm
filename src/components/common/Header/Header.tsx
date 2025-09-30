
// import styles from './styles.module.css'
import {Container, Nav, Navbar, NavDropdown } from 'react-bootstrap'
import { NavLink } from 'react-router-dom';
import { useAppDispatch , useAppSelector } from '../../../store/hook';
import HeaderLeftBar from './HeaderLeftBar/HeaderLeftBar';
import { logOut } from '../../../store/auth/authSlice';
import actGetWishlist from '../../../store/wishlist/act/actGetPorductDetails';
import { useEffect } from 'react';

//const {headerContainer , headerLogo} = styles ; 
export const Header = () => {
  const {accessToken , user } = useAppSelector((state) => state.auth)
  const dispatch = useAppDispatch()
  useEffect(() => {
  if (accessToken) {
    dispatch(actGetWishlist("ProductId"));
  }
}, [dispatch, accessToken]);
  return (
    <header style={{backgroundColor : "white"}}>
{   !accessToken && <div className='bg-black text-white text-center py-2'> Sign up now and get 20% off to your first order <Nav.Link as={NavLink} to="register" className='d-inline-block text-decoration-underline'>Sign up Now</Nav.Link></div>
}
    <Navbar expand="lg"

    >
      <Container className='gap-3'>
      <Nav.Link as={NavLink} to="/" className="d-flex align-items-center gap-1 mb-0 fs-4 fw-bold">
        <span>Our</span>
        <span className="blue-bg text-white p-1 rounded-2">Ecom</span>
      </Nav.Link>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav ">

          <Nav className="me-auto">
            {/* <Nav.Link as={NavLink} to="/" >Home</Nav.Link> */}
            <Nav.Link as={NavLink} to="categories">Shop</Nav.Link>
            <Nav.Link as ={NavLink} to=" ">On Sale</Nav.Link>
            <Nav.Link as ={NavLink} to=" ">New Arrivals</Nav.Link>
            <Nav.Link as ={NavLink} to=" ">Brands</Nav.Link>
            
          </Nav>
            {/* <form className="form-inline my-2 my-lg-0">
              <input className="form-control  " type="search" placeholder="Search Products" aria-label="Search"/>
            </form> */}

          {!accessToken ? 
          <>
            <Nav className="">
            <Nav.Link as={NavLink} to="login">Login</Nav.Link>
            <Nav.Link as={NavLink} to="register">Sign Up</Nav.Link>
            </Nav>
          </> 
          
          : 
          (<><NavDropdown
              className='me-2'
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
            
            <div className='d-flex gap-2'>
              <HeaderLeftBar/>
            </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </header>
  )
}
