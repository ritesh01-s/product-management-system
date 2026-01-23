//hello everyone
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv"
import router from "./routes/productRoute.js";
import cors from "cors";
import bodyParser from "body-parser";

const app = express ();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use(cors({origin:'*'}));

dotenv.config();
 
const PORT = process.env.PORT;


app.get ("/naveen",(req,res)=>{res.send("hello everyone")});// request response , (req,res)path

const MONGO_URL=process.env.MONGO_URL 

mongoose.connect(MONGO_URL)

.then(()=>{console.log("mongo db is connected")
    app.listen(PORT,()=>{console.log(`server is running on http://localhost:${PORT}`)})

})
.catch()
app.use('/naveen',router);
app.listen(PORT,()=>{console.log(`server is running on http://localhost:${PORT}`)}); //port number ``(formating , back tick)