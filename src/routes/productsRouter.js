import { Router } from "express";
import { getProduct, getProducts, postProduct, removeProductById  } from "../controllers/productsController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";


const router = Router();

router.get('/', getProducts);
router.get('/:id', getProduct);
router.post('/', verifyToken, postProduct);
router.delete("/:id", verifyToken, removeProductById);

export default router;
