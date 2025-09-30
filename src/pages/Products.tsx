 import { Container   } from "react-bootstrap"
 import Product from "../components/ecommerce/product/Product"
import { Loading } from "../components/feedback/Loading/Loading";
import { GridList } from "../components/common/GridList/GridList";
import { Heading } from "../components/common/Heading ";
import useProducts from "../hooks/useProducts";
 const Products = () => {
  const {record,loading,error,totalQuantity,likedlist,params , isAuthenticated} = useProducts()
  return (
    <>
    <Heading title={`${params.prefix}  Products`}/>
    <Container className="my-5 py-5">
      
      <Loading loading={loading} error={error} type="products">
        <GridList record={record}  emptymessage= { `  there are no ${params.prefix} products`}   renderfn={(el)=> <Product {...el } isLiked={likedlist.includes(el.id)}  quantity={totalQuantity[el.id] || 0 }  isAuthenticated={isAuthenticated ? true : false}/>}>
        </GridList>
      </Loading>
    </Container>
  </>
  )
}
export default Products