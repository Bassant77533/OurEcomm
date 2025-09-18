import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Heading } from '../components/common/Heading ';
import { Col, Row } from 'react-bootstrap';
import {useForm  } from "react-hook-form"
import  type {SubmitHandler  } from "react-hook-form"
import { signupschema , type RegisterInputs } from '../validation/signupSchema';
import { zodResolver } from '@hookform/resolvers/zod'
import FormInput from '../Form/Input/FormInput';
import useCheckEmailAvailabilityStatus from '../hooks/useCheckEmailAvailabilityStatus';


const Register = () => {
  const {register,handleSubmit , getFieldState , trigger ,  formState: { errors },} = useForm<RegisterInputs>({ mode : "onBlur", resolver: zodResolver(signupschema)})
  const onSubmit: SubmitHandler<RegisterInputs> = (data) => console.log(data)
  const {enteredEmail ,resetCheckEmailAvailability, emailAvailabilityStatus , checkEmailAvailability} = useCheckEmailAvailabilityStatus()  ; 
  const emailOnBlurHandler = async(e : React.FocusEvent<HTMLInputElement>)=>{
    await  trigger("email")
    const value = e.target.value ; 
    const {isDirty , invalid} =  getFieldState("email") ;  
    if(isDirty && !invalid && enteredEmail !== value) {
        checkEmailAvailability(value); 
        console.log(e);
    } 
    if( isDirty && invalid && enteredEmail ){
      resetCheckEmailAvailability() ; 
    }
  }
  return (
      <>
      <Heading title='Registeration Form'/>
      <Row>
        <Col md={{ span : 6 , offset : 3 }} >
              <Form onSubmit={handleSubmit(onSubmit)}>
                  <FormInput register={register}  label='firstname' error={errors.firstname?.message as string} name= "firstname"  />
                  <FormInput register={register}  label='lastname' error={errors.lastname?.message as string} name= "lastname"  />
                  <FormInput register={register}
                  onBlur = {emailOnBlurHandler}  
                  label='email' error={
                     errors.email?.message ?errors.email?.message
                      : emailAvailabilityStatus === "notavailable" ? 
                      "email is already on use" 
                      : emailAvailabilityStatus === "failed" ? 
                      "error from the server" : ''
                  } 
                  disable = {emailAvailabilityStatus ==="checking" ? true : false}
                  name= "email" 
                  success = {emailAvailabilityStatus === "available" ? "email is available for use " : " "}
                  formtext = {emailAvailabilityStatus === "checking" ? "we are currently checking your email availability please wait ... " : " "} 
                  />
                  <FormInput register={register}  label='password' error={errors.password?.message as string} name= "password" type='password'  />
                  <FormInput register={register}  label='confirm passwrod' error={errors.confirmpassword?.message as string} name= "confirmpassword"  type='password'/>
                  <Button className='text-white' variant="info" type="submit" disabled={emailAvailabilityStatus === "checking" ? true : false}>
                    Submit
                  </Button>
        </Form>
        </Col>
      </Row>
      </>
  )
}
export default Register