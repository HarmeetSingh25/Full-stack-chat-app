import UserModel from "../models/user.model.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import { uploadFile } from "../services/storage.service.js";
import { log } from "console";


export async function register(req, res) {
  try {
    
    const { username, password, email } = req.body;
    console.log(username, password, email);
  
    const file= req.file;
  
    if (!username || !password || !email) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }
     let image 
    if(file){
    
    image = await uploadFile({ buffer: file.buffer, fileName: req.file.originalname });
  }
  //  console.log(image,"i");
   
  
  
    const existinguser = await UserModel.findOne({
      $or: [{ email }],
    });
  
    if (existinguser) {
      console.log("gg");
      
       return res.status(409).json({
        message: "user already existed",
      });
    }
    const hashedPassword = crypto
      .createHash("sha256")
      .update(password)
      .digest("hex");
    const user = await UserModel.create({
      username,
      password: hashedPassword,
      email,
      image:image
    });
  
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.cookie("token", token);
    res.status(201).json({
      message: "User Created",
      user,
      token,
    });
  } catch (error) {
    res.status(500).json({
   message: error.message
  });
    
  }
}

export async function login(req, res) {
  const { username, email, password } = req.body;
  console.log(username, email, password);
  
  const hashedPassword = crypto
    .createHash("sha256")
    .update(password)
    .digest("hex");
  // console.log(hashedPassword);

  const isexist = await UserModel.findOne({
    $or: [{ username }, { email }],
  });

  if (!isexist) {
    return res.status(400).json({
      message: "user do not exist ",
    });
  }

  if (isexist.password != hashedPassword) {
    return res.status(401).json({
      message: "Invalid password",
    });
  }
  const token = jwt.sign({ id: isexist._id }, process.env.JWT_SECRET);


  res.cookie("token", token);
  res.status(200).json({
    message: "Login successfully",
    isexist,
  });
}

export async function getMe(req, res) {
  // try {
    // console.log(req.id);
    const user = await UserModel.findById(req.userId).select("-password");
if(!user){
  console.log("login again");
  return res.status(500).json({
message:"Login again"
    });
}else if(user) console.log("login succesed");

    res.status(200).json({
      user,
    });
  // } catch (error) {
  //   res.status(500).json({
  //     message: error.message,
  //   });
  // }
}
