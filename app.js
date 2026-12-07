const cookieParser = require("cookie-parser")
const express=require("express")
const app=express()
const router=require("C:/Users/ass85/Documents/learning/e commerce/routes/router.js")
const mongoose=require("mongoose")
const path = require("path");
const multer = require ( 'multer' ); 
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")

require("dotenv").config()


app.use(express.json())//envoie et réception de json
app.use(cookieParser())//envoie et réception de cookie
app.use(express.static(path.join(__dirname, "public")));//gestion de fichier pour res.sendfile
app.use(express.urlencoded({ extended: true }));//envoie et gestion de formulaire html
app.use("/api",router)




const connect= async ()=>{try{
    await mongoose.connect(process.env.mongo_url)
    console.log("successfully connected to the database")
    app.listen(process.env.port,()=>{
        console.log("successfully connected to the database and port")
    })
}catch(err){
    console.log(err)
}}

connect()