
import {z} from "zod" ; 
const Loginschema = z.object({
 
  email : z.email().min(1 , {error : "email   is required "}),
  password : z.string().min(1 , {error : "password is required "})

})



type LoginInputs = z.infer< typeof Loginschema>

export {Loginschema , type LoginInputs}