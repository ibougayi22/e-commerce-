const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")

const logout=async (req,res)=>{
    res.clearCookie("token")
    res.redirect("/api/signUpPage")
}

module.exports=logout