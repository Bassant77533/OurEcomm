import { useAppDispatch, useAppSelector } from "../store/hook";
import actAuthLogin from "../store/auth/act/actAuthLogin";
import { resetUI } from "../store/auth/authSlice";
import { useEffect } from "react";
import {  useNavigate, useSearchParams } from "react-router-dom";
import {useForm  } from "react-hook-form"
import  type {SubmitHandler  } from "react-hook-form"
import { Loginschema , type LoginInputs } from '../validation/loginSchema';
import { zodResolver } from '@hookform/resolvers/zod'
const useLogin  = ()=> {
  const navigate = useNavigate();
  const  {error , loading , accessToken}= useAppSelector((state)=>state.auth)
  const dispatch = useAppDispatch();
  const [searchParams , setSearchParams ] = useSearchParams() ; 
  const {register,handleSubmit ,  formState: { errors },} = useForm<LoginInputs>({ mode : "onBlur", resolver: zodResolver(Loginschema)})
  const onSubmit: SubmitHandler<LoginInputs> = async (data) => {
    if(searchParams.get("message")){ setSearchParams("")} ;
    dispatch(actAuthLogin(data)).unwrap().then(()=>{
      navigate("/") ; 
    }) ; 
    
  }
   useEffect(()=>{
      
      return ()=> { dispatch(resetUI()) }
    },[dispatch])

    return {
        error , 
        loading , 
        accessToken , 
        register,
        handleSubmit,
        onSubmit,
        errors,
        searchParams
    }
}

export { useLogin} 