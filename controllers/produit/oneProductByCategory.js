const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const productModel=require("C:/Users/ass85/Documents/learning/e commerce/models/productModel.js")

const findandUpdate=async (req,res)=>{try{
    const products = await productModel.aggregate([
        {
          $group: {
            _id: "$category",
            document: { $first: "$$ROOT" }
          }
        },
        {
          $replaceRoot: { newRoot: "$document" }
        }
      ]);
      res.send(products)
}catch(err){
    console.log(err)
}}

module.exports=findandUpdate