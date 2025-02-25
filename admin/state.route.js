const express = require('express')
const StateRoute = express.Router()
const State = require('../admin/state.model')


StateRoute.post('/addstate',(req,res)=>{
    var state = new State(req.body);
    state.save().then((state=>{
        res.send("state saved successfully");
        res.end()
    })).catch(err=>{
        res.send(err)
        res.end()
    })
})

// show all state
StateRoute.get('/showstate',(req,res)=>{
    State.find().then((state)=>{
        res.send(state);
        res.end()
    }).catch((err)=>{
        res.send(err);
        res.end("Data not found something went wrong")
    })
})


// delte product 
StateRoute.post('/deleteStatecatg/:id',async(req,res)=>{
    try {
        const deleteId = req.params.id
        const response = await State.findByIdAndDelete(deleteId)
        res.send(response)
        res.end()
        
    } catch (error) {
        res.status(500).json(error)
    }
})

// update product 

StateRoute.patch('/updateStatecatg',async(req,res)=>{
    try {
        const data = req.body
        const updates = await State.updateOne({stateid:data.stateid},{$set:{statename: data.statename}})
        const response = await updates.save()
        res.send(response)
        res.end()
    } catch (error) {
        res.status(500).json(error)
    }
})
module.exports=StateRoute

