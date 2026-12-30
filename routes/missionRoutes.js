const express=require('express')
const {missions} = require("../data/missions")
const {avengers} = require("../data/avengers")
const router = express.Router()

router.get('/',(req,res)=>{
    const status = req.query.status
    if(!status){
        return res.status(404).json({"error":"Invalid"})
    }
    const mis=missions.filter((m)=>m.status===status)
    res.status(201).json(mis)
})

router.get('/:id',(req,res)=>{
    const id = req.params.id
    if(id===undefined){
        return res.status(404).json({"error":"Invalid"})
    }
    const mis=missions.find((m)=>m.id===Number(id))
    if(mis===undefined) return res.status(404).json({"error":"not found"})
    res.json(mis)
})

router.post('/',(req,res)=>{
    const {id,name,location,difficulty,status,assignedAvengers}=req.body
    if(id===undefined || !name || !location || !difficulty || !status || !assignedAvengers){
        return res.status(400).json({"error":"invalid data"});
    }

    missions.push({id,name,location,difficulty,status,assignedAvengers});
    return res.status(201).json(missions)

})

router.patch('/:id/status',(req,res)=>{
    const id=parseInt(req.params.id)
    const status=req.body?.status

    const idx=missions.findIndex((m)=>m.id===id)

    if(typeof status!=="string" || !status.trim()){
        return res.status(400).json({"error":"Invalid Input"})
    }

    missions[idx].status=status.trim();
    return res.status(201).json(missions)
    
})

router.patch('/:id/assign',(req,res)=>{
    const id=parseInt(req.params.id)
    const avenger=Number(req.body?.avengerId)

    const idx=missions.findIndex((m)=>m.id===id)
    const avg=avengers.find((a)=>{return (a.id===avenger) && (a.status==='active')})

    if(!avg){
        return res.status(404).json({"error":"Avenger Not Found Or Avenger Not active"})
    }

    if(idx===-1){
        return res.status(404).json({"error":"Mission Not Found"})
    }

    if(!avenger){
        return res.status(400).json({"error":"Invalid Input"})
    }

    if(missions[idx].status==="completed") return res.status(409).json({"error":"Mission Completed"})

    const exist=missions[idx].assignedAvengers.find((a)=>a===avenger)


    if(exist) return res.status(409).json({"error":"avenger exist"})
    missions[idx].assignedAvengers.push(avenger);
    return res.status(201).json(missions)
    
})



module.exports = router