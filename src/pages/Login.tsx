import { Heading } from "../components/common/Heading "
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Alert, Col, Row, Spinner } from 'react-bootstrap';
import FormInput from '../Form/Input/FormInput';
import { Navigate } from "react-router-dom";
import { useLogin } from "../hooks/useLogin";
 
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
  <Heading title={"Login"}/>
  <Row>
        <Col md={{ span : 6 , offset : 3 }} >
                  {searchParams.get("message") === "account_created" ?
                  <Alert variant="success">Your account was created successfully You can Login now </Alert>
                  : searchParams.get("message") === "login_required" ?
                  <Alert >You Must Login First</Alert>
                  : ""
                  }
              <Form onSubmit={handleSubmit(onSubmit)}>
                  
                  <FormInput register={register}  label='Email' error={errors.email?.message as string} name= "email"  />
                  <FormInput register={register}  label='password' error={errors.password?.message as string} name= "password" type='password'  />
                  <Button disabled={loading === "pending" ? true : false } className='text-white' variant="info" type="submit">
                  {loading === "pending" ? <><Spinner animation='border' size='sm'></Spinner> loading...</> : "submit" }
                  </Button>
                  {error && <p style={{marginTop : "5px" , color : "red"}}>{error}</p>}
        </Form>
        </Col>
      </Row>
  
  </>
  )
}
export default Login