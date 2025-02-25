const express = require('express')
const productcatgRoute = express.Router()
const ProductCatg = require('../admin/productcatg.model')


productcatgRoute.post('/addproductcatg/:pcatgid/:pcatgname',(req,res)=>{
    var productcatg = ProductCatg({pcatgid:req.params.pcatgid,pcatgname:req.params.pcatgname});
    productcatg.save().then((productcatg=>{
        res.send("product category added successfully");
        res.end()
    })).catch(err=>{
        res.send(err)
        res.end()
    })
})


// show all product category


productcatgRoute.get('/showproductcatg',(req,res)=>{
    ProductCatg.find().then(productcatg=>{
        res.send(productcatg)
        res.end()
    }).catch(err=>{
        res.send(err)
        res.end()
    })
})


// delte product 
productcatgRoute.post('/deleteproductcatg/:id',async(req,res)=>{
    try {
        const deleteId = req.params.id
        const response = await ProductCatg.findByIdAndDelete(deleteId)
        res.send(response)
        res.end()
        
    } catch (error) {
        res.status(500).json(error)
    }
})

// update product 

productcatgRoute.patch('/updateproductcatg',async(req,res)=>{
    try {
        const data = req.body
        const updates = await ProductCatg.updateOne({pcatgid:data.pcatgid},{$set:{pcatgname: data.pcatgname}})
        const response = await updates.save()
        res.send(response)
        res.end()
    } catch (error) {
        res.status(500).json(error)
    }
})

module.exports = productcatgRoute;