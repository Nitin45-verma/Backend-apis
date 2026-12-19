const user = require("../module/userSchema");

const PostApi = async (req,res)=>{
    const {email,password} = req.body
    user.create({
        email,password
    })
    res.json({message:"data created success"})
}

module.exports = PostApi