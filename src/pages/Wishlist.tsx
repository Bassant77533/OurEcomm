import { Heading } from "../components/common/Heading "
import { Loading } from "../components/feedback/Loading/Loading";
import { GridList } from "../components/common/GridList/GridList";
import Product from "../components/ecommerce/product/Product";
import useWishlist from "../hooks/useWishlist";

const Wishlist = () => {
   const {loading , error , records}  = useWishlist()
  return (
    <>
        <Heading title={"wishList"}/>
        <Loading loading={loading} error={error} type="cart">
            <GridList emptymessage="Your wishlist is empty" record={records} renderfn={(record)=><Product {...record} isAuthenticated={true}/>}/>
        </Loading>
    </>
    
  )
}

export default Wishlist
