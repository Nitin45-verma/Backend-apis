const express = require("express")
const connection = require("./src/config/db")
const {PostApi, getApi,update,Delete} = require("./src/controllers/userapi")
const Routes = require("./src/routes/userRoutes")
const app = express()
app.use(express.json())
require("dotenv").config()
connection()

app.post("/user",PostApi)
app.get("/user",getApi)
app.patch("/user/:id",update)
app.delete("/user/:id",Delete)

app.use("/user",Routes)

app.listen(3000,()=>{
    console.log("server started successfull")
})