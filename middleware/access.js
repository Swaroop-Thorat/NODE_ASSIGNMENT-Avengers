function access(req,res,next){
    const role=req.header("x-role");

    if(role!=="admin"){
        return res.status(403).json({"error":"FORBIDDEN : admins only"})
    }

    console.log("Admin confirmed");
    
    next()
}

module.exports = access