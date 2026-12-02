import { getAllProducts , getProductById,createProduct } from "../models/productsModels.js";

export const listProducts = async () =>{
    return await getAllProducts();
}

export const findProduct = async (id)=>{
    return await getProductById(id);
}

export const addProduct = async(data)=>{

    return await createProduct(data);

}