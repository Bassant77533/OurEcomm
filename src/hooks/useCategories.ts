import { useAppSelector , useAppDispatch } from "../store/hook"
import { actGetCategories } from "../store/categories/actGetCategories"
import { useEffect } from "react"
import { cleanupCartegorySlice } from "../store/categories/categoriesSlice"

const useCategories = () => {
 const dispatch =  useAppDispatch() ; 
  const { loading , error , record } = useAppSelector((state)=>state.category)
  useEffect(()=>{
    const promise = dispatch(actGetCategories());
    return ()=>{
      promise.abort() ; 
      dispatch(cleanupCartegorySlice())
    }
  },[dispatch])

  return {error,loading,record}
}

export default useCategories
