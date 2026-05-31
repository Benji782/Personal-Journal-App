//Server Code



//Dependencies
const express = require(`express`)
const cors = require(`cors`)
const fs = require(`fs`)
const path = require("path")



app = express();
app.use(cors());
app.use(express.json())
app.use(express.static(__dirname))
const port = 3000



app.get(`/`, (req, res)=>{
    res.sendFile(path.join(__dirname, "index.html"))
})

app.post(`/`,(req, res)=>{
    const value = req.body
    console.log(value)
    fs.appendFileSync(path.join(__dirname, "logbook.json"), JSON.stringify(value) + '\n')
    res.sendStatus(200)
})

app.listen(port, ()=>{
    console.log(`listening on port ${port}`)
})
