const express = require("express");
const connectDB = require("./DB/DBCONFIG.JS");
const app = express()

app.use(express.json())

connectDB()

app.get("/hello",(request, response)=>{
    response.send("i am in class")


})

app.get("/by",(request, response)=>{
    response.send("this is my home")
})

app.get("/about",(request, response)=>{
    response.send("this is about")
})

app.post("/test",(req, res)=>{
    console.log(req.body)
})

app.post("/hi",(req, res)=>{
    console.log(req.body)
})


app.listen(5000, ()=>{
    console.log("server is running.")
})

