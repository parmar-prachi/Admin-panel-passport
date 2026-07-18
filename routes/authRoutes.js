const express = require("express");

const router = express.Router();

const authController =
    require("../controllers/authController");

const passport =
    require("../config/passport");


// SIGNUP PAGE

router.get(
    "/signup",
    authController.registerPage
);


// REGISTER USER

router.post(
    "/register",
    authController.register
);


// SIGNIN PAGE

router.get(
    "/signin",
    authController.loginPage
);


// LOGIN

router.post(
    "/signin",

    passport.authenticate(
        "local",
        {
            failureRedirect: "/signin",
            failureFlash: true
        }
    ),

    (req, res) => {

        req.flash(
            "success",
            "Login successful!"
        );

        res.redirect("/dashboard");

    }
);


// LOGOUT

router.get(
    "/logout",
    authController.logout
);


// FORGOT PASSWORD PAGE

router.get(
    "/forgot-password",
    authController.forgotPasswordPage
);


// SEND OTP

router.post(
    "/forgot-password",
    authController.sendOTP
);


// VERIFY OTP PAGE

router.get(
    "/verify-otp",
    authController.verifyOTPPage
);


// VERIFY OTP

router.post(
    "/verify-otp",
    authController.verifyOTP
);


// RESET PASSWORD PAGE

router.get(
    "/reset-password/:userId",
    authController.resetPasswordPage
);


// RESET PASSWORD

router.post(
    "/reset-password/:userId",
    authController.resetPassword
);


module.exports = router;