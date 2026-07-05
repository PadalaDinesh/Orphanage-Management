const express = require("express");

const router = express.Router();

const {

    donateNeed,

    donateChild,

    getDonationHistory

} = require("../controllers/donationController");


// ======================================
// DONATE TO ORGANIZATION NEED
// ======================================
router.post(

    "/need",

    donateNeed

);


// ======================================
// DONATE TO CHILD
// ======================================
router.post(

    "/child",

    donateChild

);


// ======================================
// GET DONATION HISTORY OF A DONOR
// ======================================
router.get(

    "/history/:login",

    getDonationHistory

);


module.exports = router;