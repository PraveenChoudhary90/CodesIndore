const UserModel = require("../Model/UserModel");
const jwt =require("jsonwebtoken");

const Insertdata  =async(req,res)=>{
    const {firstname,lastname,email,password}  =req.body;
    try {
        const User = await UserModel.create({
            firstname:firstname,
            lastname:lastname,
            email:email,
            password:password
        })
        console.log(User);
    } catch (error) {
        console.log(error)
    }
    res.send({msg:"User Signup successfully"});
}


const DisplayUser = async(req,res)=>{
    const user = await UserModel.find();
    res.send(user);
}

const Login  =async(req,res)=>{
    const { email, password} =req.body;
    const User  =await UserModel.findOne({email:email})
    console.log(User);
    if(!email){
        res.send({msg:"Invalid Email"})
    }
    if(User.password!=password){
        res.send({msg:"Invalid password"})
    }
     const token=jwt.sign({id:User._id }, process.env.JWT_SECRET, { expiresIn: "5d" });
    res.send({msg:"You are login successfully",token:token});
}



const UserAthunitication = async(req,res)=>{
     const { authorization } = req.headers;
    const token = authorization.split(" ")[1];
     try {
        const decodedToken = jwt.verify(token,  process.env.JWT_SECRET);
        console.log(decodedToken.id);
      const User = await UserModel.findById(decodedToken.id).select("-password");

      console.log(User);
      res.send({msg:"You are login successfully", User:User});
     
    } catch (error) {
         console.log(error);
     }
}


const ResetPassword  =async(req,res)=>{
    const {npass, cpass} =req.body;
    try {
        if (npass !== cpass) {
            res.status(400).send({ msg: "Passwords do not match" });
        }
        res.send({msg:"Password reset successfully"})
    } catch (error) {
        console.log(error);
    }
};


module.exports = {
    Insertdata,
    DisplayUser,
    Login,
    UserAthunitication,
    ResetPassword

}