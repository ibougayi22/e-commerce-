const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const productModel=require("C:/Users/ass85/Documents/learning/e commerce/models/productModel.js")

const producSearch=async (req,res)=>{try{
    const search=new RegExp(req.query.search, "i");
    const products=[]
    const product1=await productModel.findOne()
    const keys=Object.keys(product1.toObject())
    for(let i=1;i<4;i++){
        const key=keys[i]
        const mid=await productModel.find({[key]:search})
        products.push(mid)
    }
    res.json(products)
}catch(err){
    console.log(err)
}}

module.exports=producSearch