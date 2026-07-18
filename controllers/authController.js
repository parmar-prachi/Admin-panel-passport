const bcrypt = require("bcryptjs");
const User = require("../models/user");
const nodemailer = require("nodemailer");

// REGISTER PAGE

exports.registerPage = (req, res) => {

    res.render("signup");

};


// REGISTER USER

exports.register = async (req, res) => {

    try {

        const {
            firstName,
            lastName,
            username,
            email,
            password
        } = req.body;


        const existingUser = await User.findOne({

            $or: [
                { email: email },
                { username: username }
            ]

        });


        if (existingUser) {

            req.flash(
                "error",
                "Email or Username already exists!"
            );

            return res.redirect("/signup");

        }


        const hashedPassword = await bcrypt.hash(
            password,
            10
        );


        await User.create({

            firstName,
            lastName,
            username,
            email,
            password: hashedPassword

        });


        req.flash(
            "success",
            "Registration successful! Please login."
        );


        res.redirect("/signin");


    } catch (error) {

        console.log(error);

        req.flash(
            "error",
            "Registration failed!"
        );

        res.redirect("/signup");

    }

};


// LOGIN PAGE

exports.loginPage = (req, res) => {

    res.render("signin");

};


// LOGOUT

exports.logout = (req, res, next) => {

    req.logout((error) => {

        if (error) {

            return next(error);

        }


        req.session.destroy((error) => {

            if (error) {

                return next(error);

            }


            res.redirect("/signin");

        });

    });

};

exports.sendOTP = async (req, res) => {

    try {

        const { email } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            req.flash(
                "error",
                "Email not registered!"
            );

            return res.redirect("/forgot-password");

        }


        const otp = Math.floor(
            100000 + Math.random() * 900000
        ).toString();


        const otpExpiry = new Date(
            Date.now() + 10 * 60 * 1000
        );


        user.otp = otp;

        user.otpExpiry = otpExpiry;

        await user.save();


        const transporter = nodemailer.createTransport({

            service: "gmail",

            auth: {

                user: process.env.EMAIL_USER,

                pass: process.env.EMAIL_PASS

            }

        });


        await transporter.sendMail({

            from: process.env.EMAIL_USER,

            to: email,

            subject: "Password Reset OTP",

            text: `Your OTP is ${otp}. It is valid for 10 minutes.`

        });


        req.flash(
            "success",
            "OTP sent to your email!"
        );


        res.redirect(
            `/verify-otp?email=${email}`
        );


    } catch (error) {

        console.log(error);

        req.flash(
            "error",
            "Failed to send OTP!"
        );

        res.redirect("/forgot-password");

    }

};
// FORGOT PASSWORD PAGE

exports.forgotPasswordPage = (req, res) => {

    res.render("forgot-password");

};
// VERIFY OTP PAGE

exports.verifyOTPPage = (req, res) => {

    const { email } = req.query;

    res.render("verify-otp", {
        email
    });

};


// VERIFY OTP
exports.verifyOTP = async (req, res) => {

    try {

        const {
            otp,
            email
        } = req.body;


        const user = await User.findOne({
            email
        });


        console.log("Entered OTP:", otp);

        console.log(
            "Database OTP:",
            user ? user.otp : undefined
        );


        if (!user) {

            req.flash(
                "error",
                "User not found!"
            );

            return res.redirect(
                "/forgot-password"
            );

        }


        if (
            !user.otp ||
            user.otp !== otp ||
            new Date() > user.otpExpiry
        ) {

            req.flash(
                "error",
                "Invalid or expired OTP!"
            );

            return res.redirect(
                `/verify-otp?email=${email}`
            );

        }


        res.redirect(
            `/reset-password/${user._id}`
        );


    } catch (error) {

        console.log(error);

        req.flash(
            "error",
            "Something went wrong!"
        );

        res.redirect(
            "/forgot-password"
        );

    }

};

// RESET PASSWORD PAGE

exports.resetPasswordPage = (req, res) => {

    const userId = req.params.userId;

    res.render("reset-password", {
        userId
    });

};

// RESET PASSWORD

exports.resetPassword = async (req, res) => {

    try {

        const { password, confirmPassword } = req.body;

        const userId = req.params.userId;

        console.log("User ID:", userId);

        if (password !== confirmPassword) {

            req.flash(
                "error",
                "Passwords do not match."
            );

            return res.redirect(
                `/reset-password/${userId}`
            );

        }

        const user = await User.findById(userId);

        if (!user) {

            req.flash(
                "error",
                "User not found."
            );

            return res.redirect("/signin");

        }

        user.password = await bcrypt.hash(
            password,
            10
        );

        await user.save();

        req.flash(
            "success",
            "Password reset successfully."
        );

        res.redirect("/signin");

    } catch (error) {

        console.log(error);

        req.flash(
            "error",
            "Something went wrong."
        );

        res.redirect("/signin");

    }

};