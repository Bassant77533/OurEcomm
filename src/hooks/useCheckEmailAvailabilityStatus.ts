
import axios from "axios"
import { useState } from "react"


type TStatus =  "idle" | "checking" | "available" | "notavailable" | "failed"
const useCheckEmailAvailabilityStatus = ()=>{
    const [emailAvailabilityStatus , setEmailAvailabilityStatus] = useState<TStatus>("idle") ; 
    const [enteredEmail , setEnteredEmail] = useState<null |string> (null) ; 
    
    const checkEmailAvailability  = async(email : string)=>{
            setEnteredEmail(email) ; 
            setEmailAvailabilityStatus("checking") ;
        try {
            
            const response = await axios.get(`/users?email=${email}`)
            if(!response.data.length){
                setEmailAvailabilityStatus("available") ; 

            }else{
                setEmailAvailabilityStatus("notavailable")
            }
        
        } catch {
            setEmailAvailabilityStatus("failed")
        }
   
    }
     const resetCheckEmailAvailability = ()=>{
        setEmailAvailabilityStatus("idle") ; 
        setEnteredEmail(null) ; 
    }
    return {  emailAvailabilityStatus , checkEmailAvailability ,resetCheckEmailAvailability, enteredEmail}
}
export default useCheckEmailAvailabilityStatus ; 