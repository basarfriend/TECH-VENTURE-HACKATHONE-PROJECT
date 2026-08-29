const express = require('express');
const router = express.Router();
const path =require('path')
const fs=require('fs')
const cookieParser = require('cookie-parser')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
router.use(cookieParser())
router.use(express.json())
router.use(express.urlencoded({extended:true}))
router.use(express.static(path.join(__dirname, "../public")));
const usermodel = require('../model/usermodel');

router.get("/:userId",isUser,async(req,res)=>{
    let user=await usermodel.findOne({_id:req.params.userId})
    res.render("userProfile",{user})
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
module.exports=router;