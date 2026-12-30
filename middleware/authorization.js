function authorization(req,res,next){
    const role=req.headers["x-role"];

    if(role!=="shield-agent"){
        return res.status(403).json({"error":"FORBIDDEN : S.H.I.E.L.D agents only"})
    }

    console.log("S.H.I.E.L.D agent confirmed");
    
    next()
}

module.exports = authorization