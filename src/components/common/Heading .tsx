import { memo } from "react"

 
export const Heading  = memo(({title}: {title : string}) => {
  return (
    <div className="fw-bold fs-5 text-capitalize">{title} </div>
  )
});
