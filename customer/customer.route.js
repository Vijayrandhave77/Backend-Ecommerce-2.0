const express = require('express')
const customerRoute = express.Router()
const Customer = require('./customer.model')
const fs = require('fs')
const multer = require('multer')


// customer registration

customerRoute.post('/register',(req,res)=>{
    const customer = new Customer(req.body)
    customer.save().then(customer=>{
        if(customer!=null){
            res.send("registeration successfuly")
            res.end()
        }else{
            res.send("registeration failed")
            res.end()
        }
    }).catch(err=>{
        res.send("registeration failed")
        res.end()
    })
})

customerRoute.post('/login',(req,res)=>{
    const id = req.body.CUserId
    const pass = req.body.CUserPass
    Customer.findOne({CUserId:id,CUserPass:pass}).then(customer=>{
        res.send(customer)
        res.end()
    }).catch(err=>{
        res.send("login failed")
        res.end()
    })
})

// get image

customerRoute.get('/getimage/:cpicname',(req,res)=>{
    const picname = req.params.cpicname
    res.sendFile("D:/Coching Project/backend/customer/customerimages/"+picname)
})

// image save

const st = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'D:/Coching Project/backend/customer/customerimages')
        },
        filename: (req, file, cb) => {
            cb(null, file.originalname)
            }
})

const upload = multer({storage:st})

customerRoute.post('/savecustomerimage',upload.single('file'),(req,res)=>{
    res.send("image saved successfully")
})

// get customer for count

customerRoute.get('/getcustomercount',(req,res)=>{
    Customer.find().then(customer=>{
        res.send(customer)
        res.end()
    }).catch(err=>{
        res.send("customer count failed")
        res.end()
    })
})


// get customer details bt id

customerRoute.get('/getcustomerdetails/:cid',(req,res)=>{
    const id = req.params.cid
    Customer.findOne({Cid:id}).then(customer=>{
        res.send(customer)
        res.end()
    }).catch(err=>{
        res.send("customer details failed")
        res.end()
    })
})

// get customer list

customerRoute.get('/getcustomerlist',(req,res)=>{
    const id = req.params.cid
    Customer.find().then(customer=>{
        res.send(customer)
        res.end()
    }).catch(err=>{
        res.send("customer list failed")
        res.end()
    })
})


// enable disable vender by admin

customerRoute.put("/customermanage/:cid/:status", (req, res) => {
    Customer.updateOne(
      { Cid: req.params.cid },
      {
        $set: {
          Status: req.params.status,
        },
      }
    ).then(customer=>{
      res.send("customer Status Updates")
      res.end()
    }).catch(err=>{
      res.send(err)
      res.end()
    })
  });

module.exports = customerRoute