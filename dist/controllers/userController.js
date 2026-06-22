"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_1 = __importDefault(require("../models/user"));
const register = async (req, res) => {
    try {
        console.log("INDEX FILE LOADED");
        const { name, email, password, role } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({
                sucess: false,
                message: "name email and password are required."
            });
        }
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%*?&])[A-Za-z\d@#$!%*?&]{6,}$/;
        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                success: false,
                message: "password must contain upper case and lowercase and number and special character and must be 6 character long"
            });
        }
        const existUser = await user_1.default.findOne({
            where: { email }
        });
        if (existUser) {
            return res.status(409).json({
                success: false,
                message: "user already exists with this email id."
            });
        }
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        const user = await user_1.default.create({
            name,
            email,
            password: hashedPassword,
            role,
        });
        return res.status(201).json({
            success: true,
            message: " user register successfully",
            user: {
                userId: user.id,
                userEmail: user.email,
                userRole: user.role,
                createdAt: user.createdAt,
            },
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }
        const user = await user_1.default.findOne({
            where: { email }
        });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "No user found in database woth this emailid"
            });
        }
        const isPasswordMatched = await bcryptjs_1.default.compare(password, user.password);
        if (!isPasswordMatched) {
            return res.status(401).json({
                success: false,
                message: "password does not match.",
            });
        }
        const token = jsonwebtoken_1.default.sign({
            id: user.id,
            role: user.role,
        }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });
        return res.status(200).json({
            success: true,
            message: "login successful",
            token,
            user: {
                userId: user.id,
                userName: user.name,
                userEmail: user.email,
                createdAt: user.createdAt,
            }
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
exports.login = login;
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
//# sourceMappingURL=userController.js.map