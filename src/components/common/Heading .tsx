import { memo } from "react"

 
export const Heading  = memo(({title}: {title : string}) => {
  return (
    <div className="fw-bold fs-2 text-capitalize mb-3 text-center">{title} </div>
  )
});
