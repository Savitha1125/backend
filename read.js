const sample = require("fs")
const http=require("http")

const server=http.createServer((req,res)=>{
    if(req.url=="/file"){
sample.readFile("data.txt","utf8",(err,data)=>{
    if(err){
        res.write(err)
    }else{
        res.end(data)
    }
})
    }
    else{
        res.end("Route not found")
    }
})
server.listen(3000,()=>
    {
        console.log("sever is running in 3000")
    })

