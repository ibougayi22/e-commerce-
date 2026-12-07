const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")


const auth=async (req,res,next)=>{
    console.log("checking authentification")
    console.log(req.body)
    const token = req.cookies.token; // Extraire le token du cookie
    if(!token){
        res.send("failed to authentificate")
        return
    }
    const decoded=await jwt.verify(token,process.env.JWT_SECRET)
    req.userId=decoded.userId
    next()
}

module.exports=auth