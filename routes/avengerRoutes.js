const express=require('express')
const router=express.Router()
const { avengers }=require('../data/avengers')


router.get('/',(req,res)=>{
    const minPower=req.query.minPower
    if(minPower===undefined){
        res.json(avengers)
    }
    else{
        const power=avengers.filter((avg)=>avg.power>=Number(minPower))
        res.json(power)
    }
})  

router.get('/:id',(req,res)=>{
    const id=parseInt(req.params.id)
    const idx=avengers.findIndex((a)=>a.id===id)
    if(idx===-1) res.status(404).json({"error":"Not Found"})
    res.send(avengers[idx])
})

router.get('/active',(req,res)=>{
    const actives=avengers.filter((ele)=>{return ele.status==="active"})
    res.json(actives)
})

router.post('/',(req,res)=>{
    const newAvenger=req.body
    if(newAvenger===undefined) res.status(500).json({"error":"no data found"})
    avengers.push(newAvenger)    
    res.status(201).json(avengers)
})

router.put('/:id',(req,res)=>{
    const id=Number(req.params.id)
    const { name,power,status } = req.body || {}
    const idx=avengers.findIndex((avg)=>avg.id===id)
    if(idx===-1) res.status(400).json({"error":"Invalid"});

    if(!name || power===undefined || !staus) res.status(400).json({"error":"Invalid"});
    avengers[idx]={id,name,power,status}
    res.json(avengers)
})
router.patch('/:id',(req,res)=>{
    const id=Number(req.params.id)
    const data = req.body || {}
    const idx=avengers.findIndex((avg)=>avg.id===id)
    if(idx===-1) return res.status(400).json({"error":"Invalid"});
    
    Object.assign(avengers[idx],data)

    res.json(avengers)
})

router.delete('/:id',(req,res)=>{
    const id=Number(req.params.id)
    const idx=avengers.findIndex((avg)=>avg.id===id);
    if(idx===-1) return res.status(404).json({"error":"Not Found"})
    avengers.splice(idx,1)
    res.json(avengers)
})

module.exports = router