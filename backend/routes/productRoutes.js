import { Router } from "express";
import { getProduct, getAllProducts, createProduct, deleteProduct, updateProduct } from "../controllers/productControllers.js";

const router = Router();

router.get("/", getAllProducts);
router.get("/:id", getProduct);
router.patch("/:id", updateProduct);
router.put("/:id", createProduct);
router.delete("/:id", deleteProduct);

export default router;
