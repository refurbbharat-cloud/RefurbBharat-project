const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const generateAuthToken = require('../utils/generateToken');
const crypto = require("crypto")
const sendEmail = require("../utils/sendEmail")

// const router = express.Router();

const registerUser = async (req, res) => {

    const {name , email, phone , password} = req.body;

    if (!name || !email || !phone || !password) {
        return res.status(400).json({
            message:"all fields are required"
        })
    }

    try {
        const existingUser = await User.findOne({email});

        if (existingUser) {
            return res.status(400).json({
                message : "user already exists"
            });
        }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
        name, 
        email,
        phone, 
        password : hashedPassword
    });

    const token = generateAuthToken(newUser._id);
    
    res.status(201).json({
        success: true,
        message:"user registered succesfully",
        token,
        user:{
            userID :newUser._id,
            name:newUser.name,
            email: newUser.email,
            phone:newUser.phone
        },
    });
    
    }
    catch(error) {
        res.status(500).json({
            message: "register user failed",
            error: error.message,
        });
    }
};



const loginUser = async (req, res) => {
    const {email, password} = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message : "email and password are required"
        })
    }

    try {
        const user = await User.findOne({email});

        if (!user) {
            return res.status(400).json({
                message : "User not found : please register first"
            })
        }

        const verifyPassword = await bcrypt.compare(password, user.password);

        if (!verifyPassword) {
            return res.status(400).json({
                message : "Invalid password"
            })
        }

        const token = generateAuthToken(user._id);

        res.status(200).json ({
            success: true,
            message:"user logged in successfully",
            token,
            user:{
                userID :user._id,
                name:user.name,
                email: user.email,
                phone:user.phone
            },
        });
    }
    catch(error) {
        res.status(500).json({
            message :"login failed",
            error: error.message,
        });
    }
}


const forgotPassword = async (req, res) => {
        const email =
            typeof req.body?.email === "string"
            ? req.body.email.trim().toLowerCase()
            : "";

        if (!email || email.length > 254) {
            return res.status(400).json({
            success: false,
            message: "Please provide a valid email address.",
            });
        }

        try {
            const user = await User.findOne({ email });
            console.log(user);
            

            const responseMessage =
            "If an account exists with this email, a password reset link will be sent.";

            if (!user) {
            return res.status(200).json({
                success: true,
                message: responseMessage,
            });
            }

            const resetToken = crypto.randomBytes(32).toString("hex");

            user.resetPasswordToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

            user.resetPasswordExpires = new Date(
            Date.now() + 15 * 60 * 1000
            );

            await user.save();

            const resetLink =
            `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

            try {
            const emailResult = await sendEmail({
                to: user.email,
                subject: "Reset your RefurbBharat password",
                html: `
                <h2>Reset your RefurbBharat password</h2>
                <p>Click the link below to reset your password.</p>
                <a href="${resetLink}">Reset Password</a>
                <p>This link expires in 15 minutes.</p>
                `,
            });
            console.log("Password reset email accepted:", emailResult.messageId)
            } catch (emailError) {
            console.error(
                "Brevo email error:",
                emailError.code,
                emailError.responseCode,
                emailError.message
            );

            user.resetPasswordToken = undefined;
            user.resetPasswordExpires = undefined;
            await user.save();

            return res.status(500).json({
                success: false,
                message: "Unable to send the reset email. Please try again later.",
            });
            }

            return res.status(200).json({
            success: true,
            message: responseMessage,
            });
        } catch (error) {
            console.error(
            "Forgot password error:",
            error.name,
            error.message
            );

            return res.status(500).json({
            success: false,
            message: "Unable to process your request right now.",
            });
        }
        };

    


const resetPassword = async (req, res) => {
            const { token } = req.params;
            const { password } = req.body || {};

            if (
                typeof token !== "string" ||
                !/^[a-f0-9]{64}$/i.test(token) ||
                typeof password !== "string" ||
                password.length < 8 ||
                password.length > 128
            ) {
                return res.status(400).json({
                success: false,
                message: "Invalid token or password. Password must be 8–128 characters.",
                });
            }

            try {
            
                const hashedToken = crypto
                .createHash("sha256")
                .update(token)
                .digest("hex");


                const user = await User.findOne({
                resetPasswordToken: hashedToken,
                resetPasswordExpires: { $gt: new Date() },
                });

                if (!user) {
                return res.status(400).json({
                    success: false,
                    message: "Reset link is invalid or has expired. Please request a new one.",
                });
                }


                user.password = await bcrypt.hash(password, 12);

                user.resetPasswordToken = undefined;
                user.resetPasswordExpires = undefined;

                await user.save();

                return res.status(200).json({
                success: true,
                message: "Password reset successfully. Please log in with your new password.",
                });
            } catch (error) {
                console.error("Reset password error:", error);

                return res.status(500).json({
                success: false,
                message: "Unable to reset your password right now. Please try again.",
                });
            }
            };


module.exports = {
    registerUser,
    loginUser,
    forgotPassword,
    resetPassword,
};
