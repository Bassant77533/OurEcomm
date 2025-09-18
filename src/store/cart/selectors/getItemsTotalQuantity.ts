

import { createSelector } from "@reduxjs/toolkit"
import type { RootState } from "../../index";

const cartItemsQuantity = createSelector( (state : RootState) =>state.cart.items ,  (items)=>{
    const total =  Object.values(items).reduce(
    (total , item)=>{return total + item  }, 0 )
    return total
}
) 

export {cartItemsQuantity}