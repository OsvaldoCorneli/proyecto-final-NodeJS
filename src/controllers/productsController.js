import { listProducts , findProduct } from "../services/productsService.js";

export const getProducts = async (req, res) => {
  try {
    const products = await listProducts();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: "error al obtener los productos" });
  }
};

export const getProduct = async (req, res) =>{
try {
    console.log(req.params.id)
    const product = await findProduct(req.params.id);

    if(!product){
        res.status(404).json({error: "Producto no encontrado"});
    };

    res.status(200).json(product)

} catch (error) {
    res.status(500).json({ error: "error al obtener el producto" });
}

}