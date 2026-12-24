const NewUser = require("../module/newUser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const Register = async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const user = await NewUser.findOne({ email });
    if (user) {
      res.json({ message: "user already exists" });
      return;
    }
    const hashPassword = await bcrypt.hash(password, 10);
    await NewUser.create({ email, password: hashPassword, name });
    res.json({ message: "user created successfully" });
  } catch (error) {
    console.log("error in registration", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const login = async (req,res)=>{
    const {email ,password } = req.body;
    const user = await NewUser.findOne({email});
    if(!user){
        res.status(404).json({message:"user not found"});
        return;
    }
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
        res.status(401).json({message:"invalid credentials"});
        return;
    }
    const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1h"});
    res.json({message:"login successful", token});
}

const profile = async (req,res)=>{
    const userId = req.user.id;
    const user = await NewUser.findById(userId);
    if(!user){
        return res.status(404).json({message:"user not found"});
    }
    res.json({email:user.email,name:user.name});
}

module.exports = { Register, login , profile };
