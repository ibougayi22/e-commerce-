const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const signin=async (req,res,next)=>{
    const {email,password}=req.body
    console.log(req.body)
    console.log("email singin: "+email)
    const user=await userModel.findOne({email:email})
    if(!user){
        res.send("this email do not exist")
        return
    }
    const passwordCompare=bcrypt.compare(password,user.password)
    if(!password){
        res.send("wrong password")
        return
    }
    console.log(user)
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
        expiresIn: '1h',
    });
    res.cookie("token", token, {
        httpOnly: true, // Empêche l'accès via JavaScript
        secure: true,  // Activez cette option si vous utilisez HTTPS
        maxAge: 3600000, // Expiration (1 heure)
    });
    res.redirect("/api/userDetails");
}

module.exports=signin