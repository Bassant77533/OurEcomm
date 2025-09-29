import { useAppSelector } from "../store/hook"

const Account = () => {
    const accountInfo = useAppSelector((state)=>state.auth.user) ; 
  return (
    <div>
      <p>First name : {accountInfo?.firstname}</p>
      <p>Last name : {accountInfo?.lastname}</p>
      <p>Email : {accountInfo?.email}</p>
    </div>
  )
}

export default Account
