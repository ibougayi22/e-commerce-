const userModel=require("C:/Users/ass85/Documents/learning/e commerce/models/userModel.js")
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const basketModel=require("C:/Users/ass85/Documents/learning/e commerce/models/basketModel.js")

const addBasket=async (req,res)=>{try{

    const basketTest = await basketModel.findOneAndUpdate(
        {productId:req.cookies.productId,userId:req.userId}, // Filtre pour rechercher le document (par exemple, { productName: "Laptop" })
        { $inc: { quantity: req.body.quantity } }, // Ajouter la valeur au champ `quantity`
        { new: true } // Retourner le document mis à jour
      );
    console.log("the basketTest: "+basketTest)
    if(!basketTest.userId){
        console.log("adding to basket")
        const productId=req.cookies.productId
        console.log("adding to basket2")
        console.log("the quantity: "+req.body.quantity)
        const basket=new basketModel({userId:req.userId,productId:productId,quantity:req.body.quantity})
        basket.save()
        res.clearCookie("productId")
        res.send(basket)
    }
    else{
        res.send(basketTest)
        return
    }

}catch(err){
    console.log(err)
}}

module.exports=addBasket