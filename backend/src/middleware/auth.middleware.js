import jwt from "jsonwebtoken";
// import UserModel from "../models/user.model.js";
export async function protect(req,res,next) {

try {
    const token = req.cookies.token


    const decoded = jwt.verify(token, process.env.JWT_SECRET)


    req.userId= decoded.id
    
    
        next()

} catch (error) {


    res.status(401).json({
   message: "Invalid token"
  });
    
}    



}