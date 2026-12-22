const user = require("../module/userSchema");

// const PostApi = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const users = user.findOne({ email });
//     if (users) {
//       res.json({ message: "email is allready avalable" });
//       return;
//     }
//     user.create({
//       email,
//       password
//     });
//     res.json({ message: "data created success" });
//   } catch (error) {
//     console.log("error in post api", error);
//     res.json({ message: "internal server error" });
//   }
// };
const PostApi = async (req, res) => {
  try {
    const { email, password } = req.body;
    const users = await user.findOne({ email });
    if (users) {
      res.json({ message: "email is allready avalable" });
      return;
    }
    await user.create({
      email,
      password,
    });
    res.json({ message: "data created success" });
  } catch (error) {
    console.log("error in post api", error);
    res.json({ message: "internal server error" });
  }
};

const getData = async(req,res)=>{
    try {
        const {email} = req.body
        const data  =await user.findOne({email})

        res.json({data:data})
        
    } catch (error) {
        res.json({message:"server error"})
        console.log("getData api error",error)
    }
}

module.exports ={ PostApi, getData};
