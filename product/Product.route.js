const express =  require('express')
const productRoute = express.Router()
const Product = require('./Product.model')
const multer = require('multer')

// DONE save Product
productRoute.post('/saveproduct',(req,res)=>{
    const product = new Product(req.body)
    product.save().then(product=>{
        res.send('product save successfully')
        res.end()
    }).catch(err=>{
        res.send('error')
        res.end()
    })
})

//DONE get product all
productRoute.get('/showproduct',(req,res)=>{
    Product.find().then(product=>{
        res.send(product)
        res.end()
    }).catch(err=>{
        res.send('error',err)
        res.end()
    })
})

//DONE get product count for id
productRoute.get('/getmaxpid',(req,res)=>{
    Product.find().then(product=>{
        res.send(product)
        res.end()
    }).catch(err=>{
        res.send('error',err)
        res.end()
    })
})

//DOME save product image
const stv = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'D:/Coching Project/backend/product/productimages')
        },
        filename: (req, file, cb) => {
            cb(null, file.originalname)
            }
})

// DONE
const uploadv = multer({storage:stv})
productRoute.post('/saveproductimage',uploadv.single('file'),(req,res)=>{
    res.send('Upload Success')
    res.end()
})
//DONE get product image
productRoute.get('/getproductimage/:picname',(req,res)=>{
    const picname = req.params.picname
    const path = `D:/Coching Project/backend/product/productimages/${picname}`
    res.sendFile(path)
})

// DONE get product bt vender
productRoute.get('/showproductbyvender/:vid',(req,res)=>{
    const vid = req.params.vid
    Product.find({vid:vid}).then(product=>{
        res.send(product)
        res.end()
    }).catch(err=>{
        res.send('error',err)
        res.end()
    })
})

// get product by category
productRoute.get('/showproductbycatgid/:pcatgid',(req,res)=>{
    const pcid = req.params.pcatgid
    Product.find({pcatgid:pcid}).then(product=>{
        res.send(product)
        res.end()
    }).catch(err=>{
        res.send('error',err)
        res.end()
    })
})


// enable disable product by admin

productRoute.put("/productmanage/:pid/:status", (req, res) => {
    Product.findOneAndUpdate(
      { pid: req.params.pid },
      {
        $set: {
          Status: req.params.status,
        },
      }, { new: true } 
    ).then(product=>{  
    res.status(200).json({product})
      res.end()
    }).catch(err=>{
      res.send(err)
      res.end()
    })
  });


module.exports = productRoute