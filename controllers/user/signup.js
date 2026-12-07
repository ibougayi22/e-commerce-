const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const multer = require ( 'multer' ); 
const signup=async (req,res)=>{
    console.log(req.body)
    console.log(req.file)
    let {name,email,password,role}=req.body
    const user=await userModel.findOne({email:email})
    if(user){
        res.send("this account already exist please signup")
        return
    }

    if(!email || !password || !name){
        res.send("lack of information")
        return
    }
    let salt= await bcrypt.genSalt(10)
    let password2= await bcrypt.hash(password,salt)
    const newUser= await new userModel({email:email,name:name,password:password2,photo:req.file,role:role})
    await newUser.save()
    res.redirect("/api/signInPage")
}
module.exports=signup