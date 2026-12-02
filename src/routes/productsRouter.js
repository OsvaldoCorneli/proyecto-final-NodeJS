import { Router } from "express";
import { getProducts, getProductsId } from "../controllers/productsController.js";


const router = Router();

router.get('/', getProducts);


router.get('/:id', getProductsId)


export default router;
