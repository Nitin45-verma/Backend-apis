const user = require("../module/userSchema");

const PostApi = async (req, res) => {
 try {
   const {email,password} = req.body;
   const findUser = await user.findOne({email});
   if(findUser){
     res.json({message:"user already exists"});
     return;
   }
   const newUser = await user.create({email,password});
   res.json({message:"user created successfully",data:newUser});
 } catch (error) {
   console.log("error in PostApi", error);
    res.status(500).json({message:"internal server error"});
 }
}

const getApi = async (req, res) => {
 try {
   const userData = await user.find();
   res.json({message:"user found",data:userData});
 } catch (error) {
   console.log("error in getApi", error);
   res.status(500).json({message:"internal server error"});
 }
}

const update = async (req, res) => {
   const { id } = req.params;
   const {password} = req.body;
   try {
    const updateData  =  await user.findByIdAndUpdate(id,{password},{new:true});
    res.json({message:"user updated successfully",data:updateData});
   } catch (error) {
      console.log("error in update", error);
      res.status(500).json({message:"internal server error"});
   }
}

const Delete = async (req,res)=>{
  const {id} = req.params;
  try {
    const DeleteData  = await user.findByIdAndDelete(id);
    res.json({message:"user deleted successfully",data:DeleteData});
  } catch (error) {
    console.log("error in Delete", error);
    res.status(500).json({message:"internal server error"});
  }
}
module.exports = {PostApi,getApi,update,Delete};