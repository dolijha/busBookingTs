import dotenv from "dotenv";
dotenv.config();
import{Request,Response} from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user";

export const register =async(req:Request,res:Response)=>{
    try{
        const{name,email,password,role}=req.body;
        if(!name || !email || !password){
            return res.status(400).json({
                sucess:false,
                message:"name email and password are required."
            });
        }
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%*?&])[A-Za-z\d@#$!%*?&]{6,}$/;
        if(!passwordRegex.test(password)){
            return res.status(400).json({
                success:false,
             message:"password must contain upper case and lowercase and number and special character and must be 6 character long"
            });
        }
        const existUser=await User.findOne({where:{email}});
        if(existUser){
            return res.status(409).json({
                success:false,
                message:"user already exists with this email id."
            });
        }
        const hashedPassword= await bcrypt.hash(password,10);
        const user:any=await User.create({
            name,
            email,
            password:hashedPassword,
            role,
        });
        return res.status(201).json({
            success:true,
            message:" user register successfully",
            user:{
                userId:user.id,
                userEmail:user.email,
                userRole:user.role,
                createdAt:user.createdAt,
            },
        })
}catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        });
    }
}
export const login=async(req:Request,res:Response)=>{
    try{
      const {email,password}=req.body;
       if (!email||!password) {
       return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }
    const user: any = await User.findOne({
        where: { email }
    })
    if(!user){
        return res.status(401).json({
            success:false,
            message:"No user found in database woth this emailid"
        })
    }
     const isPasswordMatched = await bcrypt.compare(
      password,
      user.password
    );
    if (!isPasswordMatched) {
      return res.status(401).json({
        success: false,
        message: "password does not match.",
      });
    }
const token = jwt.sign(
  {
    id: user.id,
    role: user.role,
  },
  process.env.JWT_SECRET as string,
  {
    expiresIn: "7d",
  }
);
 return res.status(200).json({
    success:true,
    message:"login successful",
    token,
    user:{
        userId:user.id,
        userName: user.name,
        userEmail: user.email,
        createdAt: user.createdAt,
    }
 })
    }catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        });
    }
}


//  Send Test Email
// export const sendTestEmail = async (
//   req: Request,
//   res: Response
// ): Promise<Response> => {
//   try {
//     const { email } = req.body;

//     const otp = Math.floor(100000 + Math.random() * 900000);

//     await transporter.sendMail({
//       from: process.env.EMAIL_USER,
//       to: email,
//       subject: "Welcome Email",
//       html: `<h2>Hello User</h2>
//              <p>Your OTP is: ${otp}</p>`,
//     });

//     return res.status(200).json({
//       success: true,
//       message: "Email sent successfully",
//     });
//   } catch (error) {
//     console.error(error);

//     return res.status(500).json({
//       success: false,
//       message: "Failed to send email",
//     });
//   }
// };
