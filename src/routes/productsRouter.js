import { Router } from "express";
import { getProduct, getProducts, postProduct  } from "../controllers/productsController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";


const router = Router();

router.get('/', getProducts);
router.get('/:id', getProduct);
router.post('/', verifyToken, postProduct);

export default router;
