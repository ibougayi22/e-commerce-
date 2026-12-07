const mongoose=require("mongoose")

const basketSchema=mongoose.Schema({
    userId:String,
    productId:String,
    quantity:Number
})

const basketModel=mongoose.model("basket",basketSchema)

module.exports=basketModel