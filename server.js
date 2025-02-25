const express=  require('express')
const app = express()
const bodyParser = require('body-parser')
const PORT = 9191
const cors = require('cors')
const mongoose = require('mongoose')
const config= require('./db')
const productCatgRoute = require('./admin/productcatg.route')
const stateRoute = require('./admin/state.route')
const cityRoute = require('./admin/city.route')
const venderRoute = require('./vender/vender.route')
const productRoute = require('./product/Product.route')
const customerRoute = require('./customer/customer.route')
const paymentRoute = require('./payment')
const billRoute = require('./admin/bill/bill.route')
const paymentdetailsRoute = require('./admin/bill/paymentdetails.route')
const adminRoute = require('./admin/admin.route')


app.use(cors())
app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.json())


app.use('/productcatg',productCatgRoute)
app.use('/state',stateRoute)
app.use('/city',cityRoute)
app.use('/vender',venderRoute)
app.use('/product',productRoute)
app.use('/customer',customerRoute)
app.use('/admin',adminRoute)
app.use('/payment',paymentRoute)
app.use('/bill',billRoute)
app.use('/paymentdetails',paymentdetailsRoute)


mongoose.connect(config.URL).then(()=>{
    console.log('connected to db')
},err=>{
    console.log('err in connecting to db'+err)
}
)

app.listen(PORT,()=>{
    console.log("server is running on port "+ PORT)
})