import type { IProductType } from "./productType"

type order = {
    id : number , 
    userId : number , 
    products : IProductType[] , 
    subtotal : number 
}

export type {order}