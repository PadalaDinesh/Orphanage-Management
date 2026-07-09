const Admin = require("../models/Admin");
const Donor = require("../models/Donor");
const Organization = require("../models/Organization");
const Need = require("../models/Need");
const Child = require("../models/Child");
const Donation = require("../models/Donation");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ======================================
// ADMIN LOGIN
// ======================================

const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({

                success: false,

                message: "Please enter email and password."

            });

        }

        const admin = await Admin.findOne({

            email

        });

        if (!admin) {

            return res.status(401).json({

                success: false,

                message: "Invalid Email"

            });

        }

        const isMatch = await bcrypt.compare(

            password,

            admin.password

        );

        if (!isMatch) {

            return res.status(401).json({

                success: false,

                message: "Invalid Password"

            });

        }

        const token = jwt.sign(

            {

                id: admin._id,

                email: admin.email,

                role: admin.role

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "1d"

            }

        );

        res.json({

            success: true,

            message: "Login Successful",

            token,

            admin: {

                id: admin._id,

                name: admin.name,

                email: admin.email

            }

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
// DASHBOARD STATISTICS
// ======================================

const getDashboardStats = async (req, res) => {

    try {

        const totalDonors =
            await Donor.countDocuments();

        const totalOrganizations =
            await Organization.countDocuments();

        const totalNeeds =
            await Need.countDocuments();

        const pendingNeeds =
            await Need.countDocuments({

                status: "Pending"

            });

        const approvedNeeds =
            await Need.countDocuments({

                status: "Approved"

            });

        const rejectedNeeds =
            await Need.countDocuments({

                status: "Rejected"

            });

        const pendingChildren =
            await Child.countDocuments({

                status: "Pending"

            });

        const approvedChildren =
            await Child.countDocuments({

                status: "Approved"

            });

        const rejectedChildren =
            await Child.countDocuments({

                status: "Rejected"

            });

        const totalDonations =
            await Donation.countDocuments();

        res.json({

            success: true,

            stats: {

                totalDonors,

                totalOrganizations,

                totalNeeds,

                pendingNeeds,

                approvedNeeds,

                rejectedNeeds,

                pendingChildren,

                approvedChildren,

                rejectedChildren,

                totalDonations

            }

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
// GET ALL PENDING NEEDS
// ======================================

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
// ======================================
// APPROVE NEED
// ======================================

const approveNeed = async (req, res) => {

    try {

        const need = await Need.findById(req.params.id);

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
// ======================================
// REJECT NEED
// ======================================

const rejectNeed = async (req, res) => {

    try {

        const { reason } = req.body;

        const need = await Need.findById(req.params.id);

        if (!need) {

            return res.status(404).json({

                success: false,

                message: "Need not found"

            });

        }

        need.status = "Rejected";

        need.rejectionReason = reason || "";

        need.approvedBy = req.admin.email;

        need.approvedAt = new Date();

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

};
// ======================================
// GET PENDING CHILDREN
// ======================================

const getPendingChildren = async (req, res) => {

    try {

        const children = await Child.find({

            status: "Pending"

        }).sort({

            createdAt: -1

        });

        res.json({

            success: true,

            children

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};// ======================================
// APPROVE CHILD
// ======================================

const approveChild = async (req, res) => {

    try {

        const child = await Child.findById(req.params.id);

        if (!child) {

            return res.status(404).json({

                success: false,

                message: "Child not found"

            });

        }

        child.status = "Approved";

        child.approvedBy = req.admin.email;

        child.approvedAt = new Date();

        await child.save();

        res.json({

            success: true,

            message: "Child Approved Successfully"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};// ======================================
// REJECT CHILD
// ======================================

const rejectChild = async (req, res) => {

    try {

        const { reason } = req.body;

        const child = await Child.findById(req.params.id);

        if (!child) {

            return res.status(404).json({

                success: false,

                message: "Child not found"

            });

        }

        child.status = "Rejected";

        child.rejectionReason = reason || "";

        child.approvedBy = req.admin.email;

        child.approvedAt = new Date();

        await child.save();

        res.json({

            success: true,

            message: "Child Rejected Successfully"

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
// GET NEEDS BY STATUS
// ======================================

const getNeedsByStatus = async (req, res) => {

    try {

        const { status } = req.params;

        const needs = await Need.find({

            status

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
// ======================================
// GET CHILDREN BY STATUS
// ======================================

const getChildrenByStatus = async (req, res) => {

    try {

        const { status } = req.params;

        const children = await Child.find({

            status

        }).sort({

            createdAt: -1

        });

        res.json({

            success: true,

            children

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

module.exports = {

    login,

    getDashboardStats,

    getPendingNeeds,

    approveNeed,

    rejectNeed,

    getPendingChildren,

    approveChild,

    rejectChild,
    
    getNeedsByStatus,

    getChildrenByStatus

};