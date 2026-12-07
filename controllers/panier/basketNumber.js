const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const basketModel=require("C:/Users/ass85/Documents/learning/e commerce/models/basketModel.js")

const basketNumber=async (req,res)=>{try{
    const basket=await basketModel.find({})
    res.send(basket)
}catch(err){
    console.log(err)
}}

module.exports=basketNumber