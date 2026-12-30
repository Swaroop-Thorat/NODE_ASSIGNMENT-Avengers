function logger(req,res,next){
    req.requestTime = new Date().toISOString();

    const obj={
        requestMethod:req.method,
        requestUrl:req.originalUrl,
        requestTime:req.requestTime
    }
    console.log(obj)
    next()
}

module.exports=logger