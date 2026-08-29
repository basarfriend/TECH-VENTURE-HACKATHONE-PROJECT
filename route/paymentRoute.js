const express = require('express');
const router = express.Router();
const path =require('path')
const fs=require('fs')
const cookieParser = require('cookie-parser')
const jwt = require('jsonwebtoken');
const productmodel = require('../model/productmodel');
const userModel = require('../model/usermodel');
router.use(cookieParser())
router.use(express.json())
router.use(express.urlencoded({extended:true}))
router.use(express.static(path.join(__dirname, "../public")));

router.post('/:userId/:productId/buy',async (req,res) => {
    let product=await productmodel.findOne({_id:req.params.productId})
    let amount=product.price
    let user=await userModel.findOne({_id:req.params.userId})
    res.render('payment',{amount,product,user})
})
router.post('/:id/:productId/paymentdone',async (req,res) => {
    let product=await productmodel.findOne({_id:req.params.productId})
    let user=await userModel.findOne({_id:req.params.id})
     user.oder.push(product._id)
     await user.save()
     res.render("popup", {
         title: `${product.name} succesfully orderd`,
         message: "YOu will get your parcel soon",
         buttonText: "Go to homepage",
         buttonUrl: "/"
            });
})
module.exports=router