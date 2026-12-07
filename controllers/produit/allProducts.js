const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const productModel=require("C:/Users/ass85/Documents/learning/e commerce/models/productModel.js")

const allProduct=async (req,res)=>{try{
    const products=await productModel.find({})
    res.json(products)
}catch(err){
    console.log(err)
}}

module.exports=allProduct