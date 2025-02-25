const express = require('express')
const CityRoute = express.Router()
const City = require('../admin/city.model')


CityRoute.post('/save',(req,res)=>{
    var addCity = new City(req.body);
    addCity.save().then((city=>{
        res.send("state saved successfully");
        res.end()
    })).catch(err=>{
        res.send(err)
        res.end()
    })
})

// show all state
CityRoute.get('/getall',(req,res)=>{
    City.find({}).then((city)=>{
        res.send(city);
        res.end()
    }).catch((err)=>{
        res.send(err);
        res.end("Data not found something went wrong")
    })
})

// CityRoute.get('/getone/:ctid',(req,res)=>{
//     City.findOne({ctid:req.params.ctid}).then((city)=>{
//         res.send(city);
//         res.end()
//     }).catch((err)=>{
//         res.send(err);
//         res.end("Data not found something went wrong")
//     })
// })


// update city 

CityRoute.put('/update',(req,res)=>{
    try {
        const data = req.body;
        City.updateOne(
            { ctid: data.ctid }, 
            { $set: { ctname: data.ctname, stid: data.stid, status: data.status } }  
        ).then((res)=>{
            res.send("city updated successfully");
            res.end()
        }).catch((err)=>{
            res.send(err);
            res.end()
        })
            
           
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
    
})

// show all citys

CityRoute.get('/show',(req,res)=>{
    City.find({status:1}).then((city)=>{
        res.send(city);
        res.end()
    }).catch((err)=>{
        res.send(err);
        res.end("Data not found something went wrong")
    })
})


// show all citys by states

CityRoute.get('/showcitybystate/:stid',(req,res)=>{
    City.find({$and:[{status:1},{stid:req.params.stid}]}).then((city)=>{
        res.send(city);
        res.end()
    }).catch((err)=>{
        res.send(err);
        res.end("Data not found something went wrong")
    })
})



CityRoute.get('/searchbyname/:ctname',(req,res)=>{
    City.findOne({ctname:req.params.ctname}).then((city)=>{
        res.send(city);
        res.end()
    }).catch((err)=>{
        res,send(err)
        res.end("Data not found something went wrong")
    })
})
 
CityRoute.delete('/delete/:ctid',(req,res)=>{
    try {
        const ctid = req.params.ctid
      City.updateOne({ctid:ctid},{
            $set:{status:0}
        }).then((city)=>{
            res.send("city disable succesfully");
            res.end()
        }).catch((err)=>{
            res.send(err);
            res.end("Data not found something went wrong")
        })
        
        
    } catch (error) {
        res.status(500).json(error)
    }
})


module.exports=CityRoute

