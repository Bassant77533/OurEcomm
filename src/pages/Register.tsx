import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Heading } from '../components/common/Heading ';
import { Col, Row, Spinner } from 'react-bootstrap';
import FormInput from '../Form/Input/FormInput';
import {  Navigate } from 'react-router-dom';
import { useRegister } from '../hooks/useRegister';

const Register = () => {
    const {loading , error , accessToken , emailAvailabilityStatus , emailOnBlurHandler , register, handleSubmit , onSubmit , errors} = useRegister() ; 
   if(accessToken){
      return <Navigate to={"/"}/>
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
                  <Button className='text-white' variant="info" type="submit" disabled={emailAvailabilityStatus === "checking" || loading == "pending" ? true : false }>
                    {loading === "pending" ? <><Spinner animation='border' size='sm'></Spinner> loading...</> : "submit" }
                  </Button>
                  {error && <p style={{marginTop : "5px" , color : "red"}}>{error}</p>}
        </Form>
        </Col>
      </Row>
      </>
  )
}
export default Register