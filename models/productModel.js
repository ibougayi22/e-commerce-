const mongoose=require("mongoose")

const productSchema=mongoose.Schema({
    productName:String,
    brandName:String,
    category:String,
    image:[],
    description:String,
    price:Number,
    sellingPrice:Number
})

const productModel=mongoose.model("product",productSchema)

module.exports=productModel