const checkRole = (...allowedRoles) => {

    return (req, res, next) => {

        if (!req.user) {
            return res.redirect("/signin");
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).send("Access Denied");
        }

        next();

    };

};

module.exports = checkRole;