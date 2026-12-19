const express = require("express")
const connection = require("./src/config/db")
const app = express()
require("dotenv").config()
connection()


app.listen(3000,()=>{
    console.log("server started successfull")
})