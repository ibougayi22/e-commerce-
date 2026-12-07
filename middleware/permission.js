const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")

const permission= async (req,res,next)=>{try{
    console.log("checking permission")
    const user= await userModel.findOne({_id:req.userId})
    if(user.role!="admin"){
        res.send("you don't have the permission de add or modify product because you are a user")
        return
    }
    next()
}catch(err){
    console.log(err)
}}

module.exports=permission