const Need = require("../models/Need");
const Organization = require("../models/Organization");

// =======================================
// CREATE NEW NEED
// =======================================
const createNeed = async (req, res) => {

    try {

        const {
            login,
            title,
            description,
            category,
            targetAmount,
            deadline
        } = req.body;

        // Validation
        if (
            !login ||
            !title ||
            !description ||
            !category ||
            !targetAmount ||
            !deadline
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all fields."
            });
        }

        // Find logged-in organization
        const organization = await Organization.findOne({
            $or: [
                { email: login },
                { phone: login }
            ]
        });

        if (!organization) {
            return res.status(404).json({
                success: false,
                message: "Organization not found."
            });
        }

        // Create Need
        const need = new Need({

            organizationId: organization._id,

            organizationName: organization.orphanageName,

            title,

            description,

            category,

            targetAmount: Number(targetAmount),

            deadline

        });

        await need.save();

        res.status(201).json({

            success: true,

            message: "Need Posted Successfully",

            need

        });

    } catch (error) {

        console.log("CREATE NEED ERROR:", error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// GET NEEDS OF LOGGED-IN ORGANIZATION
// =======================================
const getOrganizationNeeds = async (req, res) => {

    try {

        const login = req.params.login;

        const organization = await Organization.findOne({

            $or: [

                { email: login },

                { phone: login }

            ]

        });

        if (!organization) {

            return res.status(404).json({

                success: false,

                message: "Organization not found."

            });

        }

        const needs = await Need.find({

            organizationId: organization._id

        }).sort({

            createdAt: -1

        });

        res.json(needs);

    } catch (error) {

        console.log("GET ORGANIZATION NEEDS ERROR:", error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// GET ALL NEEDS
// (For Donor Dashboard)
// =======================================
// ======================================
// ALL NEEDS FOR DONOR DASHBOARD
// ======================================
const getAllNeeds = async (req, res) => {

    try {

        const needs = await Need.find().sort({
            createdAt: -1
        });

        const finalNeeds = [];

        for (const need of needs) {

            const donatedAmount = need.donatedAmount || 0;

            const remainingAmount =
                need.targetAmount - donatedAmount;

            // Skip fully funded needs
            if (remainingAmount <= 0) {
                continue;
            }

            finalNeeds.push({

                _id: need._id,

                title: need.title,

                description: need.description,

                category: need.category,

                deadline: need.deadline,

                organizationName: need.organizationName,

                targetAmount: need.targetAmount,

                donatedAmount,

                remainingAmount

            });

        }

        res.json(finalNeeds);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
// =======================================
// DELETE NEED
// (Optional)
// =======================================
const deleteNeed = async (req, res) => {

    try {

        const id = req.params.id;

        await Need.findByIdAndDelete(id);

        res.json({

            success: true,

            message: "Need Deleted Successfully"

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// UPDATE NEED
// (Optional)
// =======================================
const updateNeed = async (req, res) => {

    try {

        const id = req.params.id;

        await Need.findByIdAndUpdate(

            id,

            req.body,

            {

                new: true

            }

        );

        res.json({

            success: true,

            message: "Need Updated Successfully"

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

module.exports = {

    createNeed,

    getOrganizationNeeds,

    getAllNeeds,

    deleteNeed,

    updateNeed

};