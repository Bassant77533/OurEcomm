import {  Suspense } from "react"
import LottiHandler from "./LottiHandler"

const PageSuspense = ({children} : {children : React.ReactNode}) => {
  return (
        <Suspense fallback= {<LottiHandler type = "loading" message="loading please wait "  />}>
            {children}
        </Suspense>

  )
}

export default PageSuspense
