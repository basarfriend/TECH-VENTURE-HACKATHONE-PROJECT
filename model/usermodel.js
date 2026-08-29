const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    "VID":Number,
    "username":String,
    "email":String,
    "password":String,
    "phone":Number,
    "cart":[],
    "oder":[],
    "location":[{
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'location'
        }],
    "profilepic":{
        type:String,
        default:"default.png"}
})
const userModel = mongoose.model('user', userSchema);
module.exports = userModel