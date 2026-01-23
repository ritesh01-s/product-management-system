import mongoose from "mongoose";
const productSchema=mongoose.Schema({
    name : {type:String},
    quantity:{type:Number},
    price:{type:Number}
});
const Product=mongoose.model("product",productSchema)
export default Product
