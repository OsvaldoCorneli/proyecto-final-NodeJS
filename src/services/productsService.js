import { getAllProducts , getProductById } from "../models/productsModels.js";

export const listProducts = async () =>{
    return await getAllProducts();
}

export const findProduct = async (id)=>{
    return await getProductById(id);
}