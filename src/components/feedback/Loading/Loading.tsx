import type { TLoading } from "../../../store/types/LoadingType"
import CategorySkeleton from "./Skeleton/LoadingSkeleton/CategorySkeleton";
import CartSkeleton from "./Skeleton/LoadingSkeleton/CartSkeleton";
import ProductSkeleton from "./Skeleton/LoadingSkeleton/ProductSkeleton";
import LottiHandler from "../LottiHandler";
import TableSkeleton from "./Skeleton/LoadingSkeleton/TableSkeleton"

const  skeletontype = {
    cart : CartSkeleton , 
    category : CategorySkeleton , 
    products : ProductSkeleton , 
    table : TableSkeleton ,   
}

type TLoadingProps = {
    loading : TLoading ;  
    error : string | null  ; 
    children : React.ReactNode;
    type ?: keyof typeof skeletontype ; 
}

export const Loading = ( {loading , error , children  , type ="category"} : TLoadingProps) => {
    const Component  = skeletontype[type]

{
        if (  loading == "pending") {
            return <Component/> ; 
        }
        if (loading == "failed" ){
            return  <LottiHandler type= "error" message={error as string}/>  ; 
        }
        return <>{children}</> ; 
}
}
