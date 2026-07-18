const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const session = require("express-session");
const flash = require("connect-flash");

const connectDB = require("./config/db");
const passport = require("./config/passport");

const setAuthenticated = require("./middleware/setAuthenticated");

const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const userRoutes = require("./routes/userRoutes");

// ENVIRONMENT


dotenv.config();


// DATABASE

connectDB();


// EXPRESS APP


const app = express();



// VIEW ENGINE


app.set("view engine", "ejs");

app.set(
    "views",
    path.join(__dirname, "views")
);

app.use(
    "/uploads",
    express.static(
        path.join(
            __dirname,
            "uploads"
        )
    )
);

// MIDDLEWARE


app.use(express.urlencoded({ extended: true }));

app.use(express.json());

app.use(
    express.static(
        path.join(__dirname, "public")
    )
);


// SESSION


app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));


// Flash


app.use(flash());



// PASSPORT


app.use(passport.initialize());

app.use(passport.session());



// GLOBAL VARIABLES


app.use(setAuthenticated);

app.use((req, res, next) => {

    res.locals.success = req.flash("success");

    res.locals.error = req.flash("error");

    next();

});

app.get("/", (req, res) => {

    res.redirect("/signin");

});

// ROUTES


app.use("/", authRoutes);

app.use("/", dashboardRoutes);

app.use("/", userRoutes);


// SERVER

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});