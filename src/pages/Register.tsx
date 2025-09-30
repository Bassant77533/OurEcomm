import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Heading } from '../components/common/Heading ';
import { Col, Row, Spinner } from 'react-bootstrap';
import FormInput from '../Form/Input/FormInput';
import {  Navigate } from 'react-router-dom';
import { useRegister } from '../hooks/useRegister';
import RegisterImg from "../../src/assets/Register.jpg"
const Register = () => {
    const {loading , error , accessToken , emailAvailabilityStatus , emailOnBlurHandler , register, handleSubmit , onSubmit , errors} = useRegister() ; 
   if(accessToken){
      return <Navigate to={"/"}/>
    }
  return (
      <>

      <Row className='m-0'>
         
        <Col md={6} className='p-0 ' >

              <Form onSubmit={handleSubmit(onSubmit)} style={{backgroundColor : "#ECF2FF" }} className='  gap-3 p-5 d-flex flex-column h-100 justify-content-center'>
                               <Heading title='Sign Up'/>
                <FormInput
                  register={register}
                  label="Firstname"
                  error={errors.firstname?.message as string}
                  name="firstname"
                 
                />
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
                  <Button className="text-white my-2 py-2 fs-5  fw-medium" variant="info" type="submit" disabled={emailAvailabilityStatus === "checking" || loading == "pending" ? true : false }>
                    {loading === "pending" ? <><Spinner animation='border' size='sm'></Spinner> loading...</> : "submit" }
                  </Button>
                  {error && <p style={{marginTop : "5px" , color : "red"}}>{error}</p>}
        </Form>
        </Col>
        <Col md={6} className='p-0'>
         <img src={RegisterImg} alt="Register" className=' w-100 h-100' />
      </Col>
      </Row>
      </>
  )
}
export default Register