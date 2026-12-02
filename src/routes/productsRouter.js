import { Router } from "express";
import { getProduct, getProducts, postProduct  } from "../controllers/productsController.js";


const router = Router();

router.get('/', getProducts);
router.get('/:id', getProduct);
router.post("/", postProduct);

export default router;
