const jwt = require("jsonwebtoken")
const User = require("../models//Admin");


   const authMiddleware = async (req,res,next)=>{
    const token = req?.cookies?.token;

    if(!token){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }
    try{        
        const {userId} = jwt.verify(token,process.env.JWT_SECRET)

        req.userId = userId
        next()

    }catch(error){
            return res.status(401).json({ message: "Invalid token" })
    }
}

module.exports = authMiddleware