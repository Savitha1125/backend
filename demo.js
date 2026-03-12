const http = require("http")
const fs = require("fs")

let server = http.createServer((req,res)=>{

// READ
if(req.url=="/"){
    fs.readFile("demo.json","utf8",(err,data)=>{
        if(err){
            res.write(err.toString())
        }else{
            res.end(data)
        }
    })
}

// CREATE
else if(req.url=="/create"){
    fs.readFile("demo.json","utf8",(err,data)=>{

        let details = JSON.parse(data)

        const newdetail = {
            id: details.length + 1,
            name:"sasi",
        }

        details.push(newdetail);

        fs.writeFile("demo.json",JSON.stringify(details,null,2),(err)=>{
            res.write(JSON.stringify(details,null,2))
            res.end("")
        })

    })
}

// UPDATE
else if(req.url=="/update"){
    fs.readFile("demo.json","utf8",(err,data)=>{

        let details = JSON.parse(data)

        details = details.map((item)=>{
            if(item.id === 6){
                item.name = "kavi"
            }
            return item
        })

        fs.writeFile("demo.json",JSON.stringify(details,null,2),(err)=>{
            res.write(JSON.stringify(details,null,2))
            res.end("")
        })

    })
}

// DELETE
else if(req.url=="/delete"){
    fs.readFile("demo.json","utf8",(err,data)=>{

        let details = JSON.parse(data)

        details = details.filter((item)=> item.id !== 6)

        fs.writeFile("demo.json",JSON.stringify(details,null,2),(err)=>{
            res.write(JSON.stringify(details,null,1))
            res.end()
        })

    })
}
// Search

else if(req.url=="/search"){
    fs.readFile("demo.json","utf8",(err,data)=>
    {
        let details=JSON.parse(data)
        details=details.filter((item)=>item.name=="karthi")
    res.write(JSON.stringify(details,null,2))
    res.end()
    })
}
// Sort

else if(req.url=="/sort"){
    fs.readFile("demo.json","utf8",(err,data)=>
    {
        let details=JSON.parse(data)
        details=details.sort((a,b)=>a.name.localeCompare(b.name))
        res.write(JSON.stringify(details,null,2))
        res.end()
    })
}
})

server.listen(3050,()=>{
console.log("Server running on port 3050")
})