import express from "express";
import{createProduct,getAll,update,deleteProduct}from'../controller/productController.js';
const router=express.Router();
router.post("/create",createProduct)
export default router;
router.get("/getall",getAll);
router.put("/update/:id",update);
router.delete("/delete/:id",deleteProduct);