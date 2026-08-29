const express = require('express');
const router = express.Router();
const path =require('path')
const fs=require('fs')
const cookieParser = require('cookie-parser')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');
const sellerModel = require('../../model/sellermodel');
const productmodel = require('../../model/productmodel');
router.use(cookieParser())
router.use(express.json())
router.use(express.urlencoded({extended:true}))
router.use(express.static(path.join(__dirname, "../public")));
require('dotenv').config()

router.get('/seller', (req, res) => {
    if (req.cookies.sellertoken) {
        let data=jwt.verify(req.cookies.sellertoken,process.env.authKey)
        if (data) {
            res.redirect(`/seller/${data.token}/dashbord`)
        }
        else{
            res.render("popup", {
                title: "Something Went Wrong!",
                message: "plese delete the cookies of this site then come again",
                buttonText: "Go to homepage",
                buttonUrl: "/"
            });
        }
    } else {
        res.render("sellerLogin")
    }    
});

// signup
router.post('/create-seller',async(req,res)=>{
    let {username,email,password,phone,confirmPassword,VID,gstin}=req.body
    let sellerCopy=await sellerModel.findOne({email})
    if (password!=confirmPassword) {
        res.render("popup", {
                title: "Password Releted",
                message: "Please Ensure to same your confirm pass as current pass",
                buttonText: "Go to homepage",
                buttonUrl: "/"
            });
    }
    if (sellerCopy) {
            res.render("popup", {
                title: "Something Went Wrong!",
                message: "May be you already exist .",
                buttonText: "Go to homepage",
                buttonUrl: "/seller"
            });
    }
    else{
        bcrypt.genSalt(10,function (err,salt) {
            if (err) {
                res.send('404 error')
            }
            else{
                bcrypt.hash(password,salt,async function(err,hash){
                    if (err) {
                        res.send('404 error')
                    } else {
                        let seller=await sellerModel.create({
                            username,email,password:hash,phone,gstin,VID
                        })
                        res.render("popup", {
                        title: "Account Created",
                        message: "GO back and login.",
                        buttonText: "Go to login page",
                        buttonUrl: "/seller"
                         });
                    }
                })
            }
        })
    }
})

// signin
router.post('/loginseller',async (req,res) => {
  let {email,password}=req.body
  let seller=await sellerModel.findOne({email})
  if (seller) {
    bcrypt.compare(password,seller.password,function (err,result) {
        if (result) {
            let token = jwt.sign({ token: seller._id },process.env.authKey)
            res.cookie('sellertoken',token)
            res.redirect(`/seller/${seller._id}/dashbord`)
        } else {
            res.render("popup", {
                title: "Something Went Wrong!",
                message: "Email or Password is wrong.",
                buttonText: "Go to homepage",
                buttonUrl: "/seller"
            });
        }
    })
  } else {
         res.render("popup", {
         title: "Something Went Wrong!",
         message: "Email or Password is wrong.",
         buttonText: "Go to homepage",
         buttonUrl: "/seller"
            });
  }
})

// homepage of seller
router.get('/seller/:id/dashbord',isSeller,async(req,res)=>{
    let seller=await sellerModel.findOne({_id:req.params.id})
    let productId=seller.products
    let products= await Promise.all(productId.map(async(id)=>{
        let product=await productmodel.findOne({_id:id})
        return product
    }))
    res.render('sellerDash',{seller,products})
})

// logout function
router.post('/seller/:id/logout',isSeller,async (req,res) => {
    res.clearCookie('sellertoken')
    res.redirect('/seller')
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