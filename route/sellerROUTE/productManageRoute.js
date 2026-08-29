const express = require('express');
const router = express.Router();
const path =require('path')
const fs=require('fs')
const cookieParser = require('cookie-parser')
const sellerModel = require('../../model/sellermodel');
const productmodel = require('../../model/productmodel');
const multerProduct = require('../../config/multer2');
const jwt = require('jsonwebtoken');
router.use(cookieParser())
router.use(express.json())
router.use(express.urlencoded({extended:true}))
router.use(express.static(path.join(__dirname, "../public")));
require('dotenv').config()
router.get('/seller/:id/productsCreate',async(req,res)=>{
    let seller=await sellerModel.findOne({_id:req.params.id})
    res.render('productformCreate',{seller})
})
// creating product
router.post("/seller/:id/productsCreate/done",multerProduct.single('image'),isSeller,async (req,res) => {
    let seller =await sellerModel.findOne({_id:req.params.id})
    let { name,details,price,discount,panelColor,stocks}=req.body
    let fn=req.file.filename
    let products=await productmodel.create({
        name,details,price,discount,panelColor,image:fn,seller:seller._id,stocks
    })
    seller.products.push(products._id)
    await seller.save()
    res.render("popup", {
    title: "product Created!",
    message: "Your product has been created successfully.",
    buttonText: "Go to homepage",
    buttonUrl: `/seller/${seller._id}/dashbord`
});
})

// rendering product full info
router.get('/seller/:sellerId/:productId/info',async (req,res) => {
    let product=await productmodel.findOne({_id:req.params.productId})
    let seller=await sellerModel.findOne({_id:req.params.sellerId})
    res.render('productInfo',{product,seller})    
})

// authorization
function isSeller(req,res,next) {
    if (req.cookies.sellertoken ==="") {
        res.send("Authorization denied")
    }
    else{
        let data=jwt.verify(req.cookies.sellertoken,process.env.authKey)
        req.seller=data
    }
    next()
}
module.exports=router