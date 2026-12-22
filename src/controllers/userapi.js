const user = require("../module/userSchema");
const user = require("../module/userSchema");

const PostApi = async (req,res)=>{
    try {
        const {email,password} = req.body
        const user = user.findOne({email})
        
    user.create({
        email,password
    })
    res.json({message:"data created success"})
    } catch (error) {
        console.log("error in post api", error);
        res.json({message:"internal server error"})
    }
}

module.exports = PostApi