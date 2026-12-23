const express = require("express")
const connection = require("./src/config/db")
const {PostApi, getData, update} = require("./src/controllers/userapi")
const app = express()
app.use(express.json())
require("dotenv").config()
connection()

app.post("/post",PostApi)
app.get("/get",getData)
app.patch("/:id",update)


app.listen(3000,()=>{
    console.log("server started successfull")
})