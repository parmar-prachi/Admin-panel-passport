const User = require("../models/User");


// DASHBOARD


exports.dashboard = async (req, res) => {

    try {

        const totalUsers =
            await User.countDocuments();


        const activeUsers =
            await User.countDocuments({
                status: "Active"
            });


        const inactiveUsers =
            await User.countDocuments({
                status: "Inactive"
            });


        const maleUsers =
            await User.countDocuments({
                gender: "Male"
            });


        const femaleUsers =
            await User.countDocuments({
                gender: "Female"
            });


        res.render("dashboard", {

            totalUsers,

            activeUsers,

            inactiveUsers,

            maleUsers,

            femaleUsers

        });


    } catch (error) {

        console.log(
            "Dashboard Error:",
            error
        );

        res.status(500).send(
            "Dashboard Error"
        );

    }

};