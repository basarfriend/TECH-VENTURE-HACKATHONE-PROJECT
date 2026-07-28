const mongoose=require('mongoose')
mongoose.connect('mongodb://localhost:27017/BasarBook')
.then(()=>{
    console.log("Mongodb :: connected::");
})
.catch(err=>{
    console.error(err);
    
})
const userSchema=mongoose.Schema({
    "username":String,
    "email":String,
    "phone": String,
    "DOB":{
        type:Date,    
    },
    "password":String,
    "POSTS":[
        {type:mongoose.Schema.Types.ObjectId,
            ref:"post"
        }
    ]
})
module.exports=mongoose.model("user",userSchema)