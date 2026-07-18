const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;

const bcrypt = require("bcryptjs");
const User = require("../models/user");



// LOCAL STRATEGY


passport.use(

    new LocalStrategy(

        {
            usernameField: "email",
            passwordField: "password"
        },

        async (email, password, done) => {

            try {

                const user = await User.findOne({
                    email: email
                });


                if (!user) {

                    return done(null, false, {
                        message: "Invalid Email or Password"
                    });

                }


                const isMatch = await bcrypt.compare(
                    password,
                    user.password
                );


                if (!isMatch) {

                    return done(null, false, {
                        message: "Invalid Email or Password"
                    });

                }


                return done(null, user);


            } catch (error) {

                return done(error);

            }

        }

    )

);


// SERIALIZE USER

passport.serializeUser((user, done) => {

    done(null, user.id);

});


// DESERIALIZE USER


passport.deserializeUser(async (id, done) => {

    try {

        const user = await User.findById(id);

        done(null, user);

    } catch (error) {

        done(error);

    }

});


module.exports = passport;