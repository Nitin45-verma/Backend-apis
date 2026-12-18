const mongoose = require("mongoose")

const connection = async ()=>{
    try {
        await mongoose.connect()
    } catch (error) {
        
    }
}