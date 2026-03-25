//import des modules
import express from 'express';
import mongoose from 'mongoose';
import bookRouter from "./routes/books_routes.js";
import categorieRouter from "./routes/categories_routes.js";
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.join(__dirname, '.env');
dotenv.config({ path: envPath });

console.log('Loading .env from:', envPath);
console.log('DB_URI is:', process.env.DB_URI);

//demarrer le serveur
try{
mongoose.connect(process.env.DB_URI)    
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));

const app = express();
app.use(express.json());
app.use("/api/books", bookRouter);
app.use("/api/categories", categorieRouter);


app.get("/",(req,res)=>{
    res.send("bonjour tout le monde ")
})


app.listen(5000,()=>{
    console.log("server is running ")
});

}catch(err){
    console.log(err);
};

