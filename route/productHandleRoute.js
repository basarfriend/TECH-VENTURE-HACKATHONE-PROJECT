const express = require('express');
const router = express.Router();
const path =require('path')
const fs=require('fs')
router.use(express.json())
router.use(express.urlencoded({extended:true}))
router.use(express.static(path.join(__dirname, "../public")));
const usermodel=require('../model/usermodel')
const jwt=require('jsonwebtoken')
const productmodel = require('../model/productmodel');
const sellerModel=require('../model/sellermodel')
router.post('/login/product/sort/:id',isUser,async(req,res)=>{
    let user=await usermodel.findOne({_id:req.params.id})
    let opt=req.body.sortingOpt
    let products=await productmodel.find()
    if (opt==="low") {
        products.sort((a,b)=> a.price-b.price)
        res.render("HomePage",{products:products,user:user,opt:opt})

    }
    else if (opt==="high") {
        products.sort((a,b)=> b.price-a.price)
        res.render("HomePage",{products:products,user:user,opt:opt})

    }
    else{
        res.render("HomePage",{products:products,user:user,opt:opt})
    }
})

router.get('/login/product/:id/overview',isUser,async (req,res) => {
    let product=await productmodel.findOne({_id:req.params.id})
    let seller=await sellerModel.findOne({_id:product.seller})
    res.render("productOverview",{product,seller,user:req.user.token})
})

router.get('/user/:id/order',async (req,res) => {
    let user=await usermodel.findOne({_id:req.params.id})
    ordersId=user.oder
  let ordersPromises = ordersId.map(async (e) => {
    let order = await productmodel.findOne({ _id: e });
    return order;
});

// Wait for all promises to resolve
let orders = await Promise.all(ordersPromises);
    res.render('order',{orders})
})

// authorization
function isUser(req,res,next) {
    if (req.cookies.token ==="") {
        res.send("Authorization denied")
    }
    else{
        let data=jwt.verify(req.cookies.token,process.env.authKey)
        req.user=data
    }
    next()
}

// adding cart
router.post('/user/:userid/product/:productid/cart',async (req,res) => {
    let user=await usermodel.findOne({_id:req.params.userid})
    user.cart.push(req.params.productid)
    await user.save()
    res.redirect('/')

})

// showing cart
router.get('/user/:id/cartlist',async (req,res) => {
    let user=await usermodel.findOne({_id:req.params.id})
    cartsID=user.oder
  let cartsPromises = cartsID.map(async (e) => {
    let cart = await productmodel.findOne({ _id: e });
    return cart;
});

// Wait for all promises to resolve
let carts = await Promise.all(cartsPromises);
    res.render('cart',{"products":carts})
})
module.exports=router