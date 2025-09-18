import { Heading } from "../components/common/Heading "
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Col, Row } from 'react-bootstrap';
import {useForm  } from "react-hook-form"
import  type {SubmitHandler  } from "react-hook-form"
import { Loginschema , type LoginInputs } from '../validation/loginSchema';
import { zodResolver } from '@hookform/resolvers/zod'
import FormInput from '../Form/Input/FormInput';
 
 const Login = () => {
  const {register,handleSubmit ,  formState: { errors },} = useForm<LoginInputs>({ mode : "onBlur", resolver: zodResolver(Loginschema)})
  const onSubmit: SubmitHandler<LoginInputs> = (data) => console.log(data)
  return (
  <>
  <Heading title={"Login"}/>
  <Row>
        <Col md={{ span : 6 , offset : 3 }} >
              <Form onSubmit={handleSubmit(onSubmit)}>
                  
                  <FormInput register={register}  label='Email' error={errors.email?.message as string} name= "email"  />
                  <FormInput register={register}  label='password' error={errors.password?.message as string} name= "password" type='password'  />
                  <Button className='text-white' variant="info" type="submit">
                    Submit
                  </Button>
        </Form>
        </Col>
      </Row>
  
  </>
  )
}
export default Login