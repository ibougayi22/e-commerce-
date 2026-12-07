const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const productModel=require("C:/Users/ass85/Documents/learning/e commerce/models/productModel.js")

const addProduct=async (req,res)=>{try{
    const {productName,brandName,category,description,price,sellingPrice}=req.body
    const product=await new productModel({productName:productName,brandName:brandName,category:category,description:description,price:price,sellingPrice:sellingPrice,image:req.file})
    await product.save()
    res.send(product)
}catch{
    console.log(err)
}}

module.exports=addProduct