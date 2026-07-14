const bcrypt = require("bcryptjs");
const User = require("../models/User");

//  REGISTER PAGE
exports.registerPage = (req, res) => {
    res.render("signup");
};

// REGISTER 
exports.register = async (req, res) => {
    try {

        const emailInput = req.body.email
            ? req.body.email.trim().toLowerCase()
            : "";

        const usernameInput = req.body.username
            ? req.body.username.trim()
            : "";

        // Check Email
        const existingEmail = await User.findOne({ email: emailInput });

        if (existingEmail) {
            req.flash("error", "Email already exists!");

            return res.redirect("/signup");
        }

        // Check Username
        const existingUsername = await User.findOne({
            username: usernameInput
        });

        if (existingUsername) {
            req.flash("error", "Username is already taken.");

            return res.redirect("/signup");
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        // Create User
        await User.create({
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            username: usernameInput,
            email: emailInput,
            password: hashedPassword
        });

        res.redirect("/login");

    } catch (err) {
        console.log(err);
        res.status(500).send(err.message);
    }
};

// LOGIN PAGE 
exports.loginPage = (req, res) => {
    res.render("login");
};

//  LOGIN 
exports.login = async (req, res) => {

    try {

        const emailInput = req.body.email
            ? req.body.email.trim().toLowerCase()
            : "";

        const passwordInput = req.body.password;

        // Find User
        const user = await User.findOne({
            email: emailInput
        });

        if (!user) {
            req.flash("error", "User not found.");

            return res.redirect("/login");
        }

        // Compare Password
        const match = await bcrypt.compare(
            passwordInput,
            user.password
        );

        if (!match) {
            req.flash("error", "Wrong Password!");

            return res.redirect("/login");
        }

        
        // CREATE SESSION
        

        req.session.user = {
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            username: user.username,
            email: user.email
        };

        console.log("Session Created :", req.session.user);

        return res.redirect("/dashboard");

    } catch (err) {

        console.log(err);
        return res.status(500).send(err.message);

    }

};

//  LOGOUT 
exports.logout = (req, res, next) => {

    req.logout(function (err) {

        if (err) {
            return next(err);
        }

        req.session.destroy((err) => {

            if (err) {
                return next(err);
            }

            res.clearCookie("connect.sid");
            res.redirect("/login");

        });

    });

};