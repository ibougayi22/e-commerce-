const express=require("express")
const router=express.Router()
const {signInPage,signUpPage,uploadProductsPage,updateUserPage,updateByIdPage,quantityPage,newQuantityPage}=require("C:/Users/ass85/Documents/learning/e commerce/middleware/formulaires.js")
const signup=require("C:/Users/ass85/Documents/learning/e commerce/controllers/user/signup.js")
const multer = require ( 'multer' ); 
const auth=require("C:/Users/ass85/Documents/learning/e commerce/middleware/auth.js")
const signin=require("C:/Users/ass85/Documents/learning/e commerce/controllers/user/signin.js")
const userDetails=require("C:/Users/ass85/Documents/learning/e commerce/controllers/user/userDetail.js")
const logout=require("C:/Users/ass85/Documents/learning/e commerce/controllers/user/logout.js")
const userUpdate=require("C:/Users/ass85/Documents/learning/e commerce/controllers/user/userUpdate.js")
const allUser=require("C:/Users/ass85/Documents/learning/e commerce/controllers/user/allUser.js")
const uploadProduct=require("C:/Users/ass85/Documents/learning/e commerce/controllers/produit/addProduct.js")
const permission=require("C:/Users/ass85/Documents/learning/e commerce/middleware/permission.js")
const allProduct=require("C:/Users/ass85/Documents/learning/e commerce/controllers/produit/allProducts.js")
const findProduct=require("C:/Users/ass85/Documents/learning/e commerce/controllers/produit/findProduct.js")
const oneByCategory=require("C:/Users/ass85/Documents/learning/e commerce/controllers/produit/oneProductByCategory.js")
const everyProductOfCategory=require("C:/Users/ass85/Documents/learning/e commerce/controllers/produit/everyProductOfCategory.js")
const productSearch=require("C:/Users/ass85/Documents/learning/e commerce/controllers/produit/productSearch.js")
const updateById=require("C:/Users/ass85/Documents/learning/e commerce/controllers/produit/updateProductById.js")
const addBasket=require("C:/Users/ass85/Documents/learning/e commerce/controllers/panier/addToBasket.js")
const basketNumber=require("C:/Users/ass85/Documents/learning/e commerce/controllers/panier/basketNumber.js")
const newProduct=require("C:/Users/ass85/Documents/learning/e commerce/controllers/panier/addNewProduct.js")
const deleteBasket=require("C:/Users/ass85/Documents/learning/e commerce/controllers/panier/deleteBasket.js")
const productBasket=require("C:/Users/ass85/Documents/learning/e commerce/controllers/panier/productbasket.js")

const storage = multer. diskStorage ({ 
    destination : ( req, file, cb ) => { 
      cb ( null , "photos" ); // Dossier de destination pour les fichiers téléchargés
     }, 
    filename : ( req, file, cb ) => { 
      cb ( null , Date . now () + '-' + file. originalname ); // Renommer le fichier pour inclure l'horodatage
     }, 
  }); 
const upload = multer ({ storage : storage }); 


//les page
router.get("/signInPage",signInPage)
router.get("/signUpPage",signUpPage)
router.get("/uploadProductPage",uploadProductsPage)
router.get("/updateUserPage",updateUserPage)
router.get("/updateByIdPage",updateByIdPage)
router.get("/quantityPage",quantityPage)
router.get("/newQuantityPage",newQuantityPage)
//utilisateur
router.post("/submitup",upload.single( 'photo' ),signup)
router.post("/submitin",signin)
router.get("/userDetails",auth,userDetails)
router.get("/logout",logout)
router.post("/userUpdate",auth,upload.single( 'photo' ),userUpdate)
router.get("/allUser",allUser)
//produit
router.post("/uploadProduct",auth,permission,upload.single( 'photo' ),uploadProduct)
router.get("/allProduct",allProduct)
router.get("/findProduct",findProduct)
router.get("/oneByCategory",oneByCategory)
router.get("/everyProductOfCategory",everyProductOfCategory)
router.get("/search",productSearch)
router.post("/updateProductById",upload.single( 'photo' ),updateById)
//panier
router.post("/addToBasket",auth,addBasket)
router.get("/basketNumber",basketNumber)
router.post("/addNewProduct",auth,newProduct)
router.get("/deleteBasket",auth,deleteBasket)
router.get("/productBasket",productBasket)


module.exports=router