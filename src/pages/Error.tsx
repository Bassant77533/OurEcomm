import { Link } from "react-router-dom"; 
// import { useRouteError , isRouteErrorResponse } from "react-router-dom";
import Lottie from "lottie-react";
import notfound from "../assets/lottiFiles/notFound.json"

 const Error = () => {
// const error = useRouteError() ; 
// let errormessage  : string ; 
// let errorstatus : number ; 

// if(isRouteErrorResponse(error)){
//     errormessage = error.statusText;
//     errorstatus = error.status;
// }
// else{
//     errorstatus = 404  ;
//     errormessage = "Page not found " ; 
// }
  return (
    <div className="Notfound d-flex justify-content-center align-items-center flex-column">
        <Lottie animationData={notfound} style={{width : "400px" }}/>
        <Link to='/' replace={true} >go back to safety </Link>
    </div>
  )
}
export default Error