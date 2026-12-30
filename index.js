const express=require('express')

const app=express()
app.use(express.json());

const avengerRoutes=require('./routes/avengerRoutes')
const missionRoutes=require('./routes/missionRoutes')
const logger=require('./middleware/logger')
const access=require('./middleware/access')
const authorization=require('./middleware/authorization')

app.use(logger)

app.get('/',(req,res)=>{
    res.send("S.H.I.E.L.D")
})

app.use('/api/avengers',access,avengerRoutes)
app.use('/api/missions',authorization,missionRoutes)

app.listen(3000,()=>{
    console.log("Server Running");
})