const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")

const userUpdate=async (req,res)=>{
    if(req.body.name){
        await userModel.findByIdAndUpdate(req.userId,{name:req.body.name})
    }
    if(req.body.email){
        await userModel.findByIdAndUpdate(req.userId,{email:req.body.email})
    }
    if(req.file){
        await userModel.findByIdAndUpdate(req.userId,{photo:req.file})
    }
    const salt=await bcrypt.genSalt(10)
    const password2=await bcrypt.hash(req.body.password,salt)
    if(req.body.password){
        await userModel.findByIdAndUpdate(req.userId,{password:password2})
    }
    const user= await userModel.find({_id:req.userId})
    res.send(user)
}

module.exports=userUpdate