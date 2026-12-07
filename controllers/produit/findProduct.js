const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const productModel=require("C:/Users/ass85/Documents/learning/e commerce/models/productModel.js")

const findProduct=async (req,res)=>{try{
    const product=await productModel.find({_id:req.query.id})
    res.send(product)
}catch(err){
    console.log(err)
}}

module.exports=findProduct