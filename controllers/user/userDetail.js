const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")

const userDetails=async (req,res)=>{
    console.log(req.userId)
    const user = await userModel.find({_id:req.userId})
    res.send(user)
}

module.exports=userDetails