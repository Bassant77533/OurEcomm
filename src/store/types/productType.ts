export type IProductType  = {
    id : number , 
    img : string , 
    title : string , 
    cat_prefix : string , 
    price : number,
    quantity? : number ,
    max : number ,
    isLiked : boolean 
    isAuthenticated ?: boolean 
}