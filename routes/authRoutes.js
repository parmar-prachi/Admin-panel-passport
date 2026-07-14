const router = require("express").Router();
const auth = require("../controllers/authController");
const passport = require("passport");

// register
router.get("/signup", auth.registerPage);
router.post("/register", auth.register);

// login
router.get("/login", auth.loginPage);
router.post(
    "/login",
    passport.authenticate("local", {
        successRedirect: "/dashboard",
        failureRedirect: "/login"
    })
);

// logout
router.get("/logout", auth.logout);

module.exports = router;