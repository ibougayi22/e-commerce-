const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const basketModel=require("C:/Users/ass85/Documents/learning/e commerce/models/basketModel.js")

const deleteBasket=async (req,res)=>{try{

    const basketTest = await basketModel.findOneAndDelete({productId:req.query.productId,userId:req.userId});
    if(basketTest){
        res.send("product deleted")
    }


}catch(err){
    console.log(err)
}}

module.exports=deleteBasket