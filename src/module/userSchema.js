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
    },
    name: {
      type: String,
      required: true,
      trim: true,
    }
})

const user = mongoose.model("userData",userSchema)

module.exports = user