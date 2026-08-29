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
const usermodel=require('../model/usermodel')
const upload = require('../config/multer1');
const productmodel = require('../model/productmodel');
require('dotenv').config()

router.get('/', (req, res) => {
    if (req.cookies.token) {
        let data=jwt.verify(req.cookies.token,process.env.authKey)
        if (data) {
            res.redirect(`/user/${data.token}/homepage`)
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
        res.render("userLogin")
    }    
});

// signup
router.post('/create-user',upload.single('profilepic'),async(req,res)=>{
    let {username,email,password,phone,confirmPassword,VID}=req.body
    let fn=req.file.filename
    let userCopy=await usermodel.findOne({email})
    if (password!=confirmPassword) {
        res.render("popup", {
                title: "Password Releted",
                message: "Please Ensure to same your confirm pass as current pass",
                buttonText: "Go to homepage",
                buttonUrl: "/"
            });
    }
    if (userCopy) {
            res.render("popup", {
                title: "Something Went Wrong!",
                message: "May be you already exist .",
                buttonText: "Go to homepage",
                buttonUrl: "/"
            });
        fs.unlinkSync(req.file.path)   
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
                        let user=await usermodel.create({
                            username,email,password:hash,phone,profilepic:fn,VID
                        })
                        res.render("popup", {
                        title: "Account Created",
                        message: "GO back and login.",
                        buttonText: "Go to login page",
                        buttonUrl: "/"
                         });
                    }
                })
            }
        })
    }
})

// signin
router.post('/loginUser',async (req,res) => {
  let {email,password}=req.body
  let user=await usermodel.findOne({email})
  if (user) {
    bcrypt.compare(password,user.password,function (err,result) {
        if (result) {
            let token = jwt.sign({ token: user._id },process.env.authKey)
            res.cookie('token',token)
            res.redirect(`/user/${user._id}/homepage`)
        } else {
            res.render("popup", {
                title: "Something Went Wrong!",
                message: "Email or Password is wrong.",
                buttonText: "Go to homepage",
                buttonUrl: "/"
            });
        }
    })
  } else {
         res.render("popup", {
         title: "Something Went Wrong!",
         message: "Email or Password is wrong.",
         buttonText: "Go to homepage",
         buttonUrl: "/"
            });
  }
})
// homepage of user
router.get('/user/:id/homepage',isUser,async (req,res)=>{
    let user=await usermodel.findById(req.params.id)
    let products=await productmodel.find()
    res.render('HomePage',{user,products})
})

// logout function
router.post('/user/:id/logout',isUser,async (req,res) => {
    res.clearCookie('token')
    res.redirect('/')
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


module.exports=router