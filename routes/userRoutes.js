const express = require("express");

const upload =
    require("../middleware/upload");

const router = express.Router();

const userController =
    require("../controllers/userController");

const isAuthenticated =
    require("../middleware/authMiddleware");

const checkRole =
    require("../middleware/roleMiddleware");


router.get(
    "/users",
    userController.viewUsers
);

router.get(
    "/users/:id",
    userController.viewUser
);
// ADD USER

router.get(
    "/users/add",
    isAuthenticated,
    checkRole("Super Admin", "Admin"),
    userController.addUserPage
);

router.post(
    "/users/edit/:id",

    upload.single("image"),

    userController.updateUser
);

// INSERT USER

router.post(
    "/users/add",
    isAuthenticated,
    checkRole("Super Admin", "Admin"),
    userController.insertUser
);


// VIEW USERS

router.get(
    "/users",
    isAuthenticated,
    checkRole("Super Admin", "Admin"),
    userController.viewUsers
);


// EDIT USER

router.get(
    "/users/edit/:id",
    userController.editUserPage
);

// UPDATE USER 

router.post(
    "/users/edit/:id",
    isAuthenticated,
    userController.updateUser
);

// DELETE USER

router.get(
    "/users/delete/:id",
    isAuthenticated,
    checkRole("Super Admin", "Admin"),
    userController.deleteUser
);


module.exports = router;