const mongoose=require('mongoose');
const productSchema=mongoose.Schema({
    "name":String,
    "details":String,
    "price":Number,
    "discount":Number,
    "stocks":Number,
    "seller":{
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'seller'
    },
    "panelColor":String,
    "image":String
})
module.exports=mongoose.model("products",productSchema)