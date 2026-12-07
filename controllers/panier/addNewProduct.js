const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const basketModel=require("C:/Users/ass85/Documents/learning/e commerce/models/basketModel.js")

const addNewBasket=async (req,res)=>{try{
    const basketTest=await basketModel.findOne({productId:req.cookies.productId,userId:req.userId})
    console.log("the basketTest: "+basketTest)

    if(!basketTest.userId){
        console.log("adding to basket")
        const productId=req.cookies.productId
        console.log("adding to basket2")
        console.log("the quantity: "+req.body.quantity)
        const basket=new basketModel({userId:req.userId,productId:productId,quantity:req.body.quantity})
        basket.save()
        res.clearCookie("productId")
        res.send(basket)
    }
    else{
        res.send("this product exist")
    }

}catch(err){
    console.log(err)
}}

module.exports=addNewBasket