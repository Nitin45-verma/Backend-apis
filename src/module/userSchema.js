const mongoose = require("mongoose")

const userSchema =  mongoose.Schema({ email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    }
})

const user = mongoose.model("userData",userSchema)

module.exports = user