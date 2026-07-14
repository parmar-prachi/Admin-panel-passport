module.exports = (...allowedRoles) => {


    return (req, res, next) => {


        if (!req.session.admin) {

            return res.redirect("/admin/login");

        }


        const adminRole = req.session.admin.role;



        if (!allowedRoles.includes(adminRole)) {


            return res.status(403).send(
                "Access Denied ❌"
            );


        }


        next();


    };


};