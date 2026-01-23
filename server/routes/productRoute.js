
import express from "express";
import {createProduct, deleteProduct, getAll, update}from "../controller/productController.js"
import { get } from "mongoose";


const router=express.Router();
router.post("/create",createProduct);
export default router;
router.get("/getAll",getAll);
router.put("/update/:id",update);
router.delete("/delete/:id",deleteProduct);
