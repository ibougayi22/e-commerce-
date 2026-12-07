const multer=require("multer")
const express=require("express")
const path = require("path");

const signInPage=async (req,res)=>{
    try{
        res.sendFile(path.join(__dirname, "../public/signin.html"));
    }catch(err){
        res.send(err)
        console.log(err)
    }}
const signUpPage=async (req,res)=>{
    try{
        res.sendFile(path.join(__dirname, "../public/signup.html"));
    }catch(err){
        res.send(err)
        console.log(err)
    }}
const uploadProductsPage=async (req,res)=>{
    try{
        res.sendFile(path.join(__dirname, "../public/uploadProduct.html"));
    }catch(err){
        res.send(err)
        console.log(err)
    }}
    const updateUserPage=async (req,res)=>{
        try{
            res.sendFile(path.join(__dirname, "../public/updateUser.html"));
        }catch(err){
            res.send(err)
            console.log(err)
        }}
const updateByIdPage=async (req,res)=>{
    try{
        const theId=req.query.id
        res.cookie("theId", theId, {
            httpOnly: true, // Empêche l'accès via JavaScript
            secure: true,  // Activez cette option si vous utilisez HTTPS
            maxAge: 360000, // Expiration (1 heure)
        });
        res.sendFile(path.join(__dirname, "../public/updateByIdPage.html"));
    }catch(err){
        res.send(err)
        console.log(err)
    }}
    const quantityPage=async (req,res)=>{
        try{
            const productId=req.query.productId
            res.cookie("productId", productId, {
                httpOnly: true, // Empêche l'accès via JavaScript
                secure: true,  // Activez cette option si vous utilisez HTTPS
                maxAge: 360000, // Expiration (1 heure)
            });
            res.sendFile(path.join(__dirname, "../public/quantity.html"));
        }catch(err){
            res.send(err)
            console.log(err)
        }}
        const newQuantityPage=async (req,res)=>{
            try{
                const productId=req.query.productId
                res.cookie("productId", productId, {
                    httpOnly: true, // Empêche l'accès via JavaScript
                    secure: true,  // Activez cette option si vous utilisez HTTPS
                    maxAge: 360000, // Expiration (1 heure)
                });
                res.sendFile(path.join(__dirname, "../public/newQuantity.html"));
            }catch(err){
                res.send(err)
                console.log(err)
            }}
module.exports={
    signInPage,
    signUpPage,
    uploadProductsPage,
    updateUserPage,
    updateByIdPage,
    quantityPage,
    newQuantityPage,
}