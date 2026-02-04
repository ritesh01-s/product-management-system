import Product from "../models/productModel.js";
export const createProduct= async(req,res)=>{
   const productData=new Product(req.body);
   if(!productData){
      res.status(404).json({msg:"Product Not Found."});   
   }
   await productData.save();
    res.status(200).json({msg:"Product Created Successfully!!"});
};
 export const getAll = async (req,res) => {
    try{
        const productData=await Product.find();
        if(!productData){
            req.status(404).json({msg:"Data Not Found."});
        }
        res.status(200).json(productData);
}
catch(error){
res.status(500).json({error:error});
}
};
export const update= async(req,res)=>{
try{
    const id=req.params.id;
    const productExist=await Product.findById(id);
    if(!productExist){
        res.status(401).json({msg:"Product not found"});
    }
    const updateData=await Product.findByIdAndUpdate(id,req.body,{new:true,});
         res.status(200).json(updateData);
    }catch(error){
      res.status(500).json({error:error});
    }

};
export const deleteProduct = async(req,res)=>{
try{
    const id=req.params.id;
    const productExist=await Product.findById(id);
    if(!productExist){
        res.status(401).json({msg:"Product not exist"});
    }
    await Product.findByIdAndDelete(id);
         res.status(200).json({msg:"Product deleted successfully!!!"});
    }catch(error){
      res.status(500).json({error:error});
    }

};

