
import Lottie from "lottie-react"
import empty from "../../assets/lottiFiles/empty.json"
import error from "../../assets/lottiFiles/error.json"
import loading from "../../assets/lottiFiles/loading.json"
import  success  from "../../assets/lottiFiles/success.json"

const componenttypes = {
    error  , 
    empty , 
    loading , 
    success , 
}
type LottiHandlerProps = {
    type : keyof typeof componenttypes ; 
    message ?: string  ; 
}
const LottiHandler = ( {type , message}  : LottiHandlerProps) => {
  const component = componenttypes[type] ; 
  const messagestyle = type === "error" ? {color : "red" }  : {color : "green" } 
  return (
     <div className="  d-flex flex-column align-items-center justify-content-center">
        <Lottie style={{width : "400px"}} animationData={component} />
        <p style= {messagestyle}>{message}</p>
     </div>
  )
}

export default LottiHandler
