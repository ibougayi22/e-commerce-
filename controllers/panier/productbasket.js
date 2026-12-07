const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const basketModel=require("C:/Users/ass85/Documents/learning/e commerce/models/basketModel.js")

const productBasket=async (req,res)=>{try{

    const basketTest = await basketModel.find({userId:req.query.id});
    if(basketTest){
        res.send(basketTest)
    }

}catch(err){
    console.log(err)
}}

module.exports=productBasket