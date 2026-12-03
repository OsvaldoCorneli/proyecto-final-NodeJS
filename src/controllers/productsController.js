import { listProducts , findProduct, addProduct, removeProduct } from "../services/productsService.js";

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
    const product = await findProduct(req.params.id);

    if(!product){
        return res.status(404).json({error: "Producto no encontrado"});
    };

    res.status(200).json(product)

} catch (error) {
    res.status(500).json({ error: "error al obtener el producto" });
}

}

export const postProduct = async (req, res) => {
    try {
        const { category, price, stock, brand, name, active, description, id } = req.body ?? {};

        if (
            typeof category !== "string" || !category.trim() ||
            typeof price !== "number" || !Number.isFinite(price) || price <= 0 ||
            typeof stock !== "number" || !Number.isInteger(stock) || stock < 0 ||
            typeof brand !== "string" || !brand.trim() ||
            typeof name !== "string" || !name.trim() ||
            typeof active !== "boolean" ||
            typeof description !== "string" || !description.trim()
        ) {
            return res.status(400).json({
                message: "Los datos del producto son incorrectos o están incompletos."
            });
        }

        const product = await addProduct({category,price,stock,brand,name,active,description});

        res.status(201).json(product);

    } catch (error) {
        return res.status(500).json({
            message: "Error interno del servidor."
        });
    }
};

export const removeProductById = async (req,res)=>{
    try {
        const product = await removeProduct(req.params.id);
        if(!product){
            return res.status(404).json(
                {error: "producto no encontrado"},
            )
        }

        res.status(200).json({
            message: "Producto eliminado",
            product
        })
    } catch (error) {
        res.status(500).json({
            error: "Error al eliminar el producto"
        })
    }

}