import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import router from './routes/productRoute.js';
import cors from "cors";
import bodyParser from "body-parser";



const app=express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors({origin:'*'}));
dotenv.config();
const PORT = process.env.PORT;

app.get("/ritesh", (req, res)=> {res.send("Hello Ritesh")})
const MONGO_URL=process.env.MONGO_URL;

app.use('/api', router)

mongoose.connect(MONGO_URL)
.then(()=>{console.log("mongo db is connected")
    app.listen(PORT, ()=>{console.log(`server is running on http://localhost: ${PORT}`)});
})
.catch()
app.listen(PORT, ()=>{console.log(`server is running on http://localhost: ${PORT}`)});
