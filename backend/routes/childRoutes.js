const express = require("express");
const router = express.Router();

const upload = require("../config/multer");


const {
    registerChild,
    getAllChildren,
    getChildById
} = require("../controllers/childController");




// ========================================
// REGISTER CHILD
// ========================================

router.post(

    "/register",

    upload.single("image"),

    registerChild

);

// ========================================
// GET ALL REGISTERED CHILDREN
// ========================================

router.get(

    "/all",

    getAllChildren

);

// ========================================
// GET SINGLE CHILD
// ========================================

router.get(

    "/:id",

    getChildById

);

module.exports = router;