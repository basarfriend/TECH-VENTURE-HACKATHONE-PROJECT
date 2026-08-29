const mongoose=require("mongoose")
const sellerSchema = new mongoose.Schema({
    "VID":Number,
    "username":String,
    "email":String,
    "password":String,
    "phone":Number,
    "gstin":String,
    "products":[{
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'products'
        }]
})
const sellerModel = mongoose.model('seller', sellerSchema);
module.exports = sellerModel