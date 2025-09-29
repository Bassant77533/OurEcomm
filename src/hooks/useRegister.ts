
import {useForm  } from "react-hook-form"
import  type {SubmitHandler  } from "react-hook-form"
import { signupschema , type RegisterInputs } from '../validation/signupSchema';
import { zodResolver } from '@hookform/resolvers/zod'
import useCheckEmailAvailabilityStatus from '../hooks/useCheckEmailAvailabilityStatus';
import { useAppDispatch, useAppSelector } from '../store/hook';
import actAuthRegister from '../store/auth/act/actAuthRegister';
import { useNavigate  } from 'react-router-dom';
import { useEffect } from 'react';
import { resetUI } from '../store/auth/authSlice';
const useRegister = ()=>{
    const navigate = useNavigate();
  const dispatch = useAppDispatch() ; 
  const {loading , error , accessToken} = useAppSelector((state)=>state.auth);
  const {register,handleSubmit , getFieldState , trigger ,  formState: { errors },} = useForm<RegisterInputs>({ mode : "onBlur", resolver: zodResolver(signupschema)})
  const onSubmit: SubmitHandler<RegisterInputs> = async(data) => {
    const {firstname , lastname , email , password} = data ; 
     dispatch(actAuthRegister( {firstname , lastname , email , password} )).unwrap().then(()=>{
      navigate("/login?message=account_created");
    })
  }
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
  useEffect(()=>{
    return ()=> { dispatch(resetUI()) }
  },[dispatch])

  return {loading , error , accessToken , emailAvailabilityStatus , emailOnBlurHandler , register, handleSubmit , onSubmit , errors}

}

export {useRegister}