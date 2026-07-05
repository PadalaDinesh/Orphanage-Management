const express = require("express");

const router = express.Router();

const {

    createNeed,

    getOrganizationNeeds,

    getAllNeeds

} = require("../controllers/needController");

router.post(

    "/create",

    createNeed

);

router.get(

    "/orphanage/:login",

    getOrganizationNeeds

);

router.get(

    "/all",

    getAllNeeds

);

module.exports = router;