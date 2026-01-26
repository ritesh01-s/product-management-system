import express from "express";
import { createProduct,deleteProduct,getAll,updateProduct } from "../controllers/productController.js";
const router=express.Router()
router.post("/create",createProduct)
router.get("/get",getAll);
router.put("/update/:id",updateProduct)
router.delete("/delete/:id",deleteProduct)
export default router;