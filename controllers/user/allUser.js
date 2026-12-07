const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")

const allUser=async (req,res)=>{
    const users=await userModel.find({})
    res.json(users)
}

module.exports=allUser