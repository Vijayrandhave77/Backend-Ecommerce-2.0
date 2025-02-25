const mongoose = require('mongoose')

const productSchema = mongoose.Schema({
    pid:{type:Number},
    pname:{type:String},
    pprice:{type:Number},
    oprice:{type:Number},
    ppicname:{type:String},
    pcatgid:{type:String},
    vid:{type:Number},
    Status:{type:String}
},{collection:'Producr'})

module.exports = mongoose.model('Product',productSchema)