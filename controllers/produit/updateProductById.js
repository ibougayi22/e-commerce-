const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const productModel=require("C:/Users/ass85/Documents/learning/e commerce/models/productModel.js")

const updateById= async (req,res)=>{
    try{
        console.log(req.cookies)
        const product=await productModel.findOne()
        const keys=Object.keys(product.toObject())
        for(let i=0;i<keys.length;i++){
            let key=keys[i]
            console.log("the key: "+key)
            console.log("the id: "+req.cookies.theId)
            if(req.body[key]){
                await productModel.findByIdAndUpdate(req.cookies.theId,{[key]:req.body[key]})
            }
        }
        if(req.file){
            await productModel.findByIdAndUpdate({image:file})
        }
        const modifiedProduct=await productModel.findById(req.cookies.theId)
        res.send(modifiedProduct)
    }catch(err){
        console.log(err)
    }
}

module.exports=updateById