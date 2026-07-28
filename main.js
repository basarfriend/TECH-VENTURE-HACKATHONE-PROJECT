const express=require('express')
const app=express()
const userModel=require('./model/usermodel')
const postModel=require('./model/postmodel')
const path =require('path')
const cookieParser = require('cookie-parser')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { time } = require('console')
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,"public")))
app.set('view engine',"ejs")
app.get('/',async(req,res)=>{
    if (!req.cookies.token) {
        res.render('index')
    }
    else{
        let data=jwt.verify(req.cookies.token,"1788553988")
        let user=await userModel.findOne({email:data.email})
        if (user) {
            res.redirect(`/login/profile/${user.email}`)
        }
    }
})
// ragister
app.post('/create',(req,res)=>{
    let {username,email,phone,password,dob}=req.body
    bcrypt.genSalt(10,function (err,salt) {
        bcrypt.hash(password,salt,async function (err,hash) {
           let user=await userModel.create({
            username,
            email,
            phone,
            password:hash,
            DOB:dob
        }) 
        })
    })
    res.render('popup',{username:username})
})
// login
app.post('/login',async(req,res)=>{
    let {Ephone,password}=req.body
    let userEmail=await userModel.findOne({email:Ephone})
    let userPhone=await userModel.findOne({phone:Ephone})
    if (userEmail || userPhone) {
        let user=userEmail||userPhone
        bcrypt.compare(password,user.password,function (err,result) {
            if (result) {
                  let token=jwt.sign({email:user.email},"1788553988")
                  res.cookie('token',token)
                res.redirect(`/login/profile/${user.email}`)
            } else {
                res.send("User or Pass is wrong")
            }
        })
    } else {
        res.send('User or Pass is wrong')
    }
})
// profile page
app.get('/login/profile/:email',isLoggedIn,async(req,res)=>{
    let user=await userModel.findOne({email:req.params.email})
    let posts=await postModel.find({user:user._id})
    let users=await userModel.find()
    let postAndUser=[];
    for(let e of users){
        let allposts=await postModel.find({user:e._id})
        for(let f of allposts){
            let postAndUserObj={user:e.username,post:f.POSTS}
            postAndUser.push(postAndUserObj);
        }
    }
    res.render('profile',{user,posts,postAndUser})
})
// isLoggedIn
function isLoggedIn(req,res,next) {
    if (!req.cookies.token) {
        res.redirect('/')
    }
    try{
        let data = jwt.verify(req.cookies.token,"1788553988");
        req.user = data;
        next();
    }
    catch(err){
        res.clearCookie("token");
        res.redirect("/");
    }
}
// logout
app.get('/logout',isLoggedIn,(req,res)=>{
    res.cookie("token","")
    res.redirect('/')
})
// post upload
app.post('/:userEmail/post',isLoggedIn,async(req,res)=>{
    let userEmail=req.params.userEmail
    let user=await userModel.findOne({email:userEmail})
    let post=await postModel.create({
        POSTS:req.body.userPost,
        user:user._id
    })
    user.POSTS.push(post._id)
    await user.save()
    res.redirect(`/login/profile/${user.email}`)
})
// post delete
app.get('/:email/:postId/post/delete',isLoggedIn,async(req,res)=>{
    let {email,postId}=req.params
    let post=await postModel.findOneAndDelete({_id:postId})
    await userModel.findOneAndUpdate(
    {email},
    {
        $pull:{
            POSTS:postId
        }
    }
)
    res.redirect(`/login/profile/${email}`)
    
})
// post edit
app.post('/:postId/post/edit',isLoggedIn,async(req,res)=>{
    let post=await postModel.findOneAndUpdate({_id:req.params.postId},{POSTS:req.body.userPost},{returnDocument:'after'})
    res.redirect("/")
})
// live
app.listen(5173)