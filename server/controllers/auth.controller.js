const User = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Login = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    
    if (!name || !email || !password){
      return res.status(400).json({ message: "Enter all fields" });
    }

    
    let existingUser = await User.findOne({ email });

   
    if (!existingUser) {
      const hashedPassword = await bcrypt.hash(password, 10);

      const newAdmin = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "admin",
      });

      const token = jwt.sign(
        { userId: newAdmin._id, role: newAdmin.role },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 1000,
      });

      return res.status(201).json({
        message: "Admin account created & logged in",
        token,
        user: {
          id: newAdmin._id,
          name: newAdmin.name,
          email: newAdmin.email,
          role: newAdmin.role,
        },
      });
    }

    
    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: existingUser._id, role: existingUser.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 1000, 
    });

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
        role: existingUser.role,
      },
    });

  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const checkAuth = async(req,res) =>{
  
    try{
       const userId = req.userId   

      const user = await User.findById(userId).select("-password")

      res.status(201).json({
        authenticated : true,
        user
      })

    }catch(error){
      res.status(500).json({
        message : "Internal Server Error",
        error : error.message
      })
    }
}

const logout = async(req,res)=>{
  try{
    res.clearCookie("token")
    res.json({ message: "Logged out" })
  }catch(error){
    res.status(500).json({
        message : "Internal Server Error",
        error : error.message
      })
  }
}

module.exports = {Login , checkAuth , logout};
