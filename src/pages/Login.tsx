import { Heading } from "../components/common/Heading "
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Alert, Col, Row, Spinner } from 'react-bootstrap';
import FormInput from '../Form/Input/FormInput';
import { Navigate } from "react-router-dom";
import { useLogin } from "../hooks/useLogin";
 import RegisterImg from "../../src/assets/Register.jpg"

 const Login = () => {
 const {  error , 
        loading , 
        accessToken , 
        register,
        handleSubmit,
        onSubmit,
        errors,
      searchParams} = useLogin() ; 
  if(accessToken){
      return <Navigate to={"/"}/>
  }
  return (
  <>

  <Row className="m-0">
        <Col md={6} className="p-0" >
                
              <Form onSubmit={handleSubmit(onSubmit)} style={{backgroundColor : "#EEEDED"}} className='  gap-3 p-5 d-flex flex-column h-100 justify-content-center' >
                  
                    {searchParams.get("message") === "account_created" ?
                  <Alert  variant="success">Your account was created successfully You can Login now </Alert>
                  : searchParams.get("message") === "login_required" ?
                  <Alert >You Must Login First</Alert>
                  : ""
                  }
                    <Heading title={"Login"}/>
                  <FormInput register={register}  label='Email' error={errors.email?.message as string} name= "email"  />
                  <FormInput register={register}  label='password' error={errors.password?.message as string} name= "password" type='password'  />
                  <Button className='text-white my-2 py-2 fs-5  fw-medium ' variant="info"  disabled={loading === "pending" ? true : false }   type="submit">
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
export default Login