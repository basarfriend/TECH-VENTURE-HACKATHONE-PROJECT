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
    res.render('payment',{amount,product})
})
router.post('/:id/paymentdone',async (req,res) => {
    let product=await productmodel.findOne({_id:req.params.id})
     res.render("popup", {
         title: `${product.name} succesfully orderd`,
         message: "YOu will get your parcel soon",
         buttonText: "Go to homepage",
         buttonUrl: "/"
            });
})
module.exports=router