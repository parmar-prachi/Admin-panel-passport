const User = require("../models/user");
const bcrypt = require("bcryptjs");



// ADD USER PAGE
exports.addUserPage = (req, res) => {

    res.render("users/addUser");

};


// INSERT USER
exports.insertUser = async (req, res) => {

    try {

        const {
            firstName,
            lastName,
            username,
            email,
            password,
            role,
            status
        } = req.body;


        const existingUser = await User.findOne({

            $or: [
                { email },
                { username }
            ]

        });


        if (existingUser) {

            return res.send("User already exists");

        }


        const hashedPassword = await bcrypt.hash(password, 10);


        await User.create({

            firstName,
            lastName,
            username,
            email,
            password: hashedPassword,
            role,
            status

        });


        res.redirect("/users");


    } catch (error) {

        console.log(error);

        res.send("Error inserting user");

    }

};


// VIEW USERS
exports.viewUsers = async (req, res) => {

    try {

        const users = await User.find();

        res.render("table", {
            users
        });

    } catch (error) {

        console.log(error);

        req.flash(
            "error",
            "Unable to load users."
        );

        res.redirect("/dashboard");

    }

};
// EDIT USER PAGE
exports.editUserPage = async (req, res) => {

    try {

        const user = await User.findById(
            req.params.id
        );

        if (!user) {

            req.flash(
                "error",
                "User not found."
            );

            return res.redirect("/users");

        }

        res.render(
            "edit-user",
            {
                user
            }
        );

    } catch (error) {

        console.log(error);

        req.flash(
            "error",
            "Unable to load user."
        );

        res.redirect("/users");

    }

};


// UPDATE USER
exports.updateUser = async (req, res) => {

    try {

        const {
            firstName,
            lastName,
            mobile,
            gender,
            dob,
            age,
            address,
            city,
            state,
            pincode,
            education,
            occupation,
            hobbies,
            joiningDate,
            status,
            role
        } = req.body;


        const user = await User.findById(
            req.params.id
        );


        if (!user) {

            req.flash(
                "error",
                "User not found."
            );

            return res.redirect("/users");

        }


        // ROLE PERMISSION CHECK

        const allowedRoles = {

            "Super Admin": [
                "Admin",
                "Manager",
                "Employee"
            ],

            "Admin": [
                "Manager",
                "Employee"
            ],

            "Manager": [
                "Employee"
            ]

        };


        const currentRole = req.user.role;


        if (
            !allowedRoles[currentRole] ||
            !allowedRoles[currentRole].includes(role)
        ) {

            req.flash(
                "error",
                "You are not allowed to assign this role."
            );

            return res.redirect(
                `/users/edit/${req.params.id}`
            );

        }


        // UPDATE USER DETAILS

        user.firstName = firstName;

        user.lastName = lastName;

        user.mobile = mobile;

        user.gender = gender;

        user.dob = dob;

        user.age = age;

        user.address = address;

        user.city = city;

        user.state = state;

        user.pincode = pincode;

        user.education = education;

        user.occupation = occupation;

        user.hobbies = hobbies;

        user.joiningDate = joiningDate;

        user.status = status;

        user.role = role;

        if (req.file) {

            user.image =
                req.file.filename;

        }
        
        await user.save();


        req.flash(
            "success",
            "User profile updated successfully!"
        );


        res.redirect(
            `/users/${user._id}`
        );


    } catch (error) {

        console.log(error);

        req.flash(
            "error",
            "Failed to update user."
        );

        res.redirect("/users");

    }

};


// DELETE USER
exports.deleteUser = async (req, res) => {

    try {

        await User.findByIdAndDelete(req.params.id);

        res.redirect("/users");

    } catch (error) {

        console.log(error);

        res.send("Error deleting user");

    }

};
exports.viewUser = async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user) {

            req.flash(
                "error",
                "User not found."
            );

            return res.redirect("/users");

        }

        res.render("view", {
            user
        });

    } catch (error) {

        console.log(error);

        req.flash(
            "error",
            "Unable to load user profile."
        );

        res.redirect("/users");

    }

};