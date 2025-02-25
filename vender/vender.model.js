var mongoose = require('mongoose')
const Vender = new mongoose.Schema({
    VUserId:{type:String},
    VUserPass:{
        type:String
    },
    VenderName:{type:String},
    VAddress:{type:String},
    VContact:{type:Number},
    VEmail:{type:String},
    VPicName:{type:String},
    Vid:{type:Number},
    Status:{type:String}
},
{collection:"Vender"})

module.exports=mongoose.model("Vender",Vender)