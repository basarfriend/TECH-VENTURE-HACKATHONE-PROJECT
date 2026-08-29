const express=require('express')
const app=express()
const path = require('path');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const db=require('./config/mongoose-connection')
// Routes
const userLoginRoute=require('./route/userLoginRoute')
const sellerLoginRoute=require('./route/sellerROUTE/sellerLoginRoute')
const productManageRoute=require('./route/sellerROUTE/productManageRoute')
const sellerProfileRoute=require('./route/sellerROUTE/sellerProfileRoute')
const productHandleRoute=require('./route/productHandleRoute')
const userprofileRoute=require('./route/userProfileRoute')
const userprofileSettingRoute=require('./route/userProfileSettingRoute')
const paymentRoute=require('./route/paymentRoute')

app.use('/',userLoginRoute)
app.use('/',sellerLoginRoute)
app.use('/',productManageRoute)
app.use('/',sellerProfileRoute)
app.use('/',productHandleRoute)
app.use('/login/profile/id',userprofileRoute)
app.use('/login/profile/id',userprofileSettingRoute)
app.use('/login/product',paymentRoute)

app.listen(5173)