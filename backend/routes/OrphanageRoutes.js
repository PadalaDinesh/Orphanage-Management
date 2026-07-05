const express = require("express");
const router = express.Router();

const nodemailer = require("nodemailer");
const Organization = require("../models/Organization");

// ================= EMAIL SETUP =================

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// ================= SIGNUP =================

router.post("/signup", async (req, res) => {

    try {

        const existingEmail = await Organization.findOne({
            email: req.body.email
        });

        if (existingEmail) {

            return res.json({
                success: false,
                message: "Email already exists"
            });

        }

        const existingPhone = await Organization.findOne({
            phone: req.body.phone
        });

        if (existingPhone) {

            return res.json({
                success: false,
                message: "Phone already exists"
            });

        }

        const organization = new Organization({

            orphanageName: req.body.orphanageName,

            personName: req.body.personName,

            phone: req.body.phone,

            email: req.body.email

        });

        await organization.save();

        // Send welcome email (Don't fail signup if email fails)

        try {

            await transporter.sendMail({

                from: process.env.EMAIL_USER,

                to: organization.email,

                subject: "Welcome to HopeBridge",

                text: "You have successfully signed up as Orphanage."

            });

        }

        catch (mailError) {

            console.log("Signup Email Error :", mailError.message);

        }

        res.json({

            success: true,

            message: "Signup Successful"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});

// ================= SEND OTP =================

router.post("/send-otp", async (req, res) => {

    try {

        const { login } = req.body;

        const user = await Organization.findOne({

            $or: [

                { email: login },

                { phone: login }

            ]

        });

        if (!user) {

            return res.json({

                success: false,

                message: "User not found"

            });

        }

        const otp = Math.floor(

            100000 + Math.random() * 900000

        );

        user.otp = otp;

        user.otpExpiry = Date.now() + (2 * 60 * 1000);

        await user.save();
        // Try to send OTP email
        try {

            await transporter.sendMail({

                from: process.env.EMAIL_USER,

                to: user.email,

                subject: "OTP for Login",

                text: `Your OTP is ${otp}. It is valid for 2 minutes.`

            });

        }

        catch (mailError) {

            console.log("OTP Email Error :", mailError.message);

        }

        console.log("OTP :", otp);

        res.json({

            success: true,

            message: "OTP sent successfully"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});

// ================= VERIFY OTP =================

router.post("/verify-otp", async (req, res) => {

    try {

        const { login, otp } = req.body;

        const user = await Organization.findOne({

            $or: [

                { email: login },

                { phone: login }

            ]

        });

        if (!user) {

            return res.json({

                success: false,

                message: "User not found"

            });

        }

        if (!user.otp) {

            return res.json({

                success: false,

                message: "OTP not generated"

            });

        }

        if (Date.now() > user.otpExpiry) {

            return res.json({

                success: false,

                message: "OTP expired"

            });

        }

        if (Number(user.otp) !== Number(otp)) {

            return res.json({

                success: false,

                message: "Invalid OTP"

            });

        }

        user.otp = null;
        user.otpExpiry = null;

        await user.save();

        res.json({

            success: true,

            message: "Login successful"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});

module.exports = router;