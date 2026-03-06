import Product from "../models/Product.js";
import mongoose from "mongoose";

export const getAllProducts = async (req, res) => {
  try {
    const allProducts = await Product.find();
    if(!allProducts){
      return res.status(200).json({message: "Nothing to show", success: true})
    }
    res.status(200).json({message: "Retrieved all information", success: true, allProducts});

  } catch (error) {
    res.status(404).json({message: "Internal Server Error"});
    console.error("Error : ", error.body);
  }
}

export const getProduct = async (req, res) => {
  try {
    const {id} = req.params;
    const singleProduct = await Product.findById(id);
    if(!mongoose.Types.ObjectId.isValid(id)){
      return res.status(400).json({message: "ID not Found", success: false});
    }
    res.status(200).json({message: singleProduct, success: true});
  } catch (error) {
    res.status(404).json({message: "Internal Server Error"});
    console.error("Error : ", error.body);
  }
}

export const createProduct = async (req, res) => {
  try {
    const {name, price, image} = req.body;
    if(!name || !price || !image){
      return res.status(400).json({message: "Parameters not satisfied", success: false});
    }
    const newProduct = new Product({name, price, image});
    const savedProduct = await newProduct.save();
    res.status(200).json({message: savedProduct, success: true});
  } catch (error) {
    res.status(404).json({message: "Internal Server Error"});
    console.error("Error : ", error.message);
  }
}

export const deleteProduct = async (req, res) => {
  try {
      const {id} = req.params;
      if(!id){
        return res.status(400).json({message: "ID not found", success: false});
    }
      await Product.findByIdAndDelete(id);
      res.status(200).json({message: "Deleted successfully", success: true});
  } catch (error) {
    res.status(404).json({message: "Internal server error"});
    console.error("Error: ", error.message);
  }
}

export const updateProduct = async (req, res) => {
  try{
    const {id} = req.params;
    if(!id){
      return res.status(400).json({message: "ID not found"});
    }
    const {name, price, image} = req.body;
    const updatedProduct = await Product.findByIdAndUpdate(id, {name, price, image}, {new: true} );
    res.status(200).json({message: updatedProduct, success: true});
  }
  catch(error){
    res.status(404).json({message: "Internal server error"});
    console.error("Error : ", error.message);
  }
}