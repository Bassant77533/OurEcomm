
import {z} from "zod" ; 
const signupschema = z.object({
  firstname : z.string().min(1 , {error : "first name is required "}),
  lastname : z.string().min(1 , {error : "last name is required "}),
  email : z.string().min(1 , {error : "email   is required "}),
  password : z.string().min(8 , {error : "password must be at least 8 characters  "}).regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.[\W]).{8,}$/
),
  confirmpassword : z.string().min(1 , {error : "confirm password is required "})
}).refine( (data)=> data.password === data.confirmpassword , {
  error : "password and confirm password must be the same " , 
  path : ["confirmpassword" ] 
})



type RegisterInputs = z.infer< typeof signupschema>

export {signupschema , type RegisterInputs}