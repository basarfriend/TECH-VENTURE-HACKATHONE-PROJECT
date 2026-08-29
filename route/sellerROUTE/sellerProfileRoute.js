const express = require('express');
const router = express.Router();
const jwt= require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const bcrypt=require('bcrypt');
const productmodel = require('../../model/productmodel');
const sellermodel = require('../../model/sellermodel');
require('dotenv').config()
router.get('/seller/:id/profile',isSeller,async(req,res)=>{
    let seller=await sellermodel.findOne({_id:req.params.id})
    let productsId=seller.products
    let prices=[]
    let stocks=[]
    let products=await Promise.all(productsId.map(async(e)=>{
        let product=await productmodel.findOne({_id:e})
        prices.push(product.price)
        stocks.push(product.stocks)
        return product;
    }))
    const totalProducts=seller.products.length
    const totalStock=stocks.reduce((acc, curr) => acc + curr, 0);
    const totalInventoryValue=prices.reduce((acc, curr) => acc + curr, 0);
    res.render('sellerProfile', { seller: seller, stats: { totalProducts, totalStock, totalInventoryValue }, products: products });
});
// authorization
function isSeller(req,res,next) {
    if (req.cookies.sellertoken ==="") {
        res.send("Authorization denied")
    }
    else{
        let data=jwt.verify(req.cookies.sellertoken,process.env.authKey)
        req.user=data
    }
    next()
}
module.exports = router;