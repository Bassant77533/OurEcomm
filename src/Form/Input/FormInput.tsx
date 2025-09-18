import Form from 'react-bootstrap/Form';
import type { Path , FieldValues, UseFormRegister } from 'react-hook-form';
 

type TInputprops<TFieldValue extends FieldValues> = {
    label : string 
    name : Path<TFieldValue> 
    error : string  
    type ?: string  
    register : UseFormRegister<TFieldValue>
    onBlur ?: (e : React.FocusEvent<HTMLInputElement>) => void
    success ?:string , 
    formtext ?:string ,
    disable ?:boolean ,
}

const FormInput = <TFieldValue extends FieldValues >({ disable, formtext, success ,label ,  type = "text", register , name , error  , onBlur} : TInputprops<TFieldValue>) => {
 
   const onBlurHandler = (e : React.FocusEvent<HTMLInputElement>) =>{
      if(onBlur) {
        onBlur(e) ; 
        register(name).onBlur(e) ; 
      }else{
        register(name).onBlur(e) ; 
      }
    }
  return (
   
    <Form.Group className="mb-3" >
                <Form.Label>{label} </Form.Label>
                <Form.Control isInvalid={!!error} 
                isValid ={!!success}
                type={type} placeholder="Enter Your First name "  
                {...register(name)}
                onBlur={onBlurHandler}
                disabled  = {disable}
                />
                <Form.Text>{formtext ?  formtext : ""}</Form.Text>
                <Form.Control.Feedback type="valid"> {success}</Form.Control.Feedback>
                <Form.Control.Feedback type="invalid"> {error}</Form.Control.Feedback>
    </Form.Group>
  )
}

export default FormInput
