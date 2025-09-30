import styles from './styles.module.css'
import { Header , Footer } from "../../components/common";
import { Outlet } from "react-router-dom";
import { Container } from 'react-bootstrap';
const {container , wrapper } = styles  ; 
 const MainLayout = () => {
  return (
    <div className={container} style={{backgroundColor : "#ececec" , position : "relative"}}>
        <Header/>
        <Container className={wrapper}  >
          <Outlet/>
        </Container>
        <Footer/>
    </div>
  )
}
export default MainLayout