import express from "express";
import dotenv from "dotenv";
dotenv.config()   //congiguration of dotenv
import productRoutes from "./routes/productRoutes.js";
import connectDB from "./config/db.js";

//Create a instance of express
const app = express();

app.use(express.json())     //IMPORTANT LEARNING DEBUGGED MYSELF - use this middleware to use json creating and puting methods
//create a middleware for routes
app.use("/api/product", productRoutes)

//connect to mongodb
connectDB();

//Listen to a port and start a server
const PORT = process.env.PORT || 5001;
app.listen(PORT, console.log("Server running in : ", PORT));

