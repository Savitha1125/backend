let server = require("http")

let app = server.createServer((req, res) => {

    res.write("This is sample page")
    res.end()
})

app.listen(4050, () => {
    console.log("Server running on port 4050")
})