const mongoose = require("mongoose")

const connection = async ()=>{
    try {
        await mongoose.connect(process.env.DB_URL)
        console.log("Database connected successfully")
    } catch (error) {
        console.log("error",error);
        
    }
}

module.exports = connection