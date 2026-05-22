const mongoose=require(`mongoose`);
const urlschema=new mongoose.Schema({
    shortid:{
        type:String,
        required:true,
        unique:true
    },
    redirect:{
        type:String,
        required:true,
    },
    visitHistory:[{timestamp:{type:Number}}]
})
const url=mongoose.model(`url`,urlschema)
module.exports=url