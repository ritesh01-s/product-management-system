import mongoose from "mongoose";
const productSchema = mongoose.Schema(
    {
    Name:{type:String, required:true},
    Quantity:{type:Number,required:true},
    Price:{type:Number,required:true}
}
);
const Product=mongoose.model("product",productSchema)
export default Product