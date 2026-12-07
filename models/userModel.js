const mongoose=require("mongoose")

userSchema=mongoose.Schema({
    name:String,
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:String,
    photo:[],
    role:String
})

userModel=mongoose.model("user",userSchema)

module.exports=userModel