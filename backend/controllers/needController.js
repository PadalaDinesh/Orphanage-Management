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

        const image = req.file ? req.file.filename : "";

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

        // Remaining code...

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

     const need = new Need({

    organizationId: organization._id,

    organizationName: organization.orphanageName,

    title,

    description,

    category,

    image,

    targetAmount: Number(targetAmount),

    deadline,

    status: "Pending",

    approvedBy: null,

    approvedAt: null,

    rejectionReason: ""

});

        await need.save();

        res.status(201).json({

            success: true,

            message:
                "Need submitted successfully. Waiting for Admin Approval.",

            need

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// GET NEEDS OF LOGGED-IN ORPHANAGE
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

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// DONOR DASHBOARD
// ONLY APPROVED NEEDS
// =======================================

const getAllNeeds = async (req, res) => {

    try {

        const needs = await Need.find({

            status: "Approved"

        }).sort({

            createdAt: -1

        });

        const finalNeeds = [];

        for (const need of needs) {

            const donatedAmount =
                need.donatedAmount || 0;

            const remainingAmount =
                need.targetAmount - donatedAmount;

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

                remainingAmount,

                status: need.status

            });

        }

        res.json(finalNeeds);

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};// =======================================
// ADMIN
// GET PENDING NEEDS
// =======================================

const getPendingNeeds = async (req, res) => {

    try {

        const needs = await Need.find({

            status: "Pending"

        }).sort({

            createdAt: -1

        });

        res.json({

            success: true,

            needs

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// ADMIN
// GET APPROVED NEEDS
// =======================================

const getApprovedNeeds = async (req, res) => {

    try {

        const needs = await Need.find({

            status: "Approved"

        }).sort({

            approvedAt: -1

        });

        res.json({

            success: true,

            needs

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// ADMIN
// GET REJECTED NEEDS
// =======================================

const getRejectedNeeds = async (req, res) => {

    try {

        const needs = await Need.find({

            status: "Rejected"

        }).sort({

            updatedAt: -1

        });

        res.json({

            success: true,

            needs

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// ADMIN
// APPROVE NEED
// =======================================

const approveNeed = async (req, res) => {

    try {

        const need = await Need.findById(

            req.params.id

        );

        if (!need) {

            return res.status(404).json({

                success: false,

                message: "Need not found"

            });

        }

        need.status = "Approved";

        need.approvedBy = req.admin.email;

        need.approvedAt = new Date();

        need.rejectionReason = "";

        await need.save();

        res.json({

            success: true,

            message: "Need Approved Successfully"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// ADMIN
// REJECT NEED
// =======================================

const rejectNeed = async (req, res) => {

    try {

        const { reason } = req.body;

        const need = await Need.findById(

            req.params.id

        );

        if (!need) {

            return res.status(404).json({

                success: false,

                message: "Need not found"

            });

        }

        need.status = "Rejected";

        need.approvedBy = req.admin.email;

        need.approvedAt = new Date();

        need.rejectionReason = reason || "No reason provided";

        await need.save();

        res.json({

            success: true,

            message: "Need Rejected Successfully"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};// =======================================
// DELETE NEED
// =======================================

const deleteNeed = async (req, res) => {

    try {

        const need = await Need.findByIdAndDelete(

            req.params.id

        );

        if (!need) {

            return res.status(404).json({

                success: false,

                message: "Need not found"

            });

        }

        res.json({

            success: true,

            message: "Need Deleted Successfully"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// UPDATE NEED
// =======================================

const updateNeed = async (req, res) => {

    try {

        const need = await Need.findByIdAndUpdate(

            req.params.id,

            req.body,

            {

                new: true

            }

        );

        if (!need) {

            return res.status(404).json({

                success: false,

                message: "Need not found"

            });

        }

        res.json({

            success: true,

            message: "Need Updated Successfully",

            need

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
// ======================================
// GET SINGLE NEED
// ======================================

const getNeedById = async (req, res) => {

    try {

        const need = await Need.findById(req.params.id);

        if (!need) {

            return res.status(404).json({

                success: false,

                message: "Need not found"

            });

        }

        res.json({

            success: true,

            need

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// EXPORTS
// =======================================

module.exports = {

    createNeed,

    getOrganizationNeeds,

    getAllNeeds,

    getPendingNeeds,

    getApprovedNeeds,

    getRejectedNeeds,

    approveNeed,

    rejectNeed,

    deleteNeed,

    updateNeed,
     getNeedById

};  