const Child = require("../models/Child");

// ==========================================
// REGISTER CHILD
// ==========================================

const registerChild = async (req, res) => {

    try {

       const {

    name,
    phone,
    email,
    registeredBy,
    study,
    amount,
    date

} = req.body;

        // Duplicate Phone

        const phoneExists = await Child.findOne({

            phone

        });

        if (phoneExists) {

            return res.status(400).json({

                success: false,
                message: "Phone already exists"

            });

        }

        // Duplicate Email

        const emailExists = await Child.findOne({

            email

        });

        if (emailExists) {

            return res.status(400).json({

                success: false,
                message: "Email already exists"

            });

        }

        const child = new Child({

            name,

            phone,

            email,
            
            registeredBy,

            study,

            amount: Number(amount),

            date,

            image: req.file ? req.file.filename : "",

            // Admin Approval

            status: "Pending",

            approvedBy: null,

            approvedAt: null,

            rejectionReason: ""

        });

        await child.save();

        res.status(201).json({

            success: true,

            message:
                "Child submitted successfully. Waiting for Admin Approval.",

            child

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

// ==========================================
// DONOR DASHBOARD
// ONLY APPROVED CHILDREN
// ==========================================

const getAllChildren = async (req, res) => {

    try {

        const children = await Child.find({

            status: "Approved"

        }).sort({

            createdAt: -1

        });

        const finalChildren = [];

        for (const child of children) {

            const donatedAmount =
                child.donatedAmount || 0;

            const remainingAmount =
                child.amount - donatedAmount;

            // Remove fully funded child

            if (remainingAmount <= 0) {

                await Child.findByIdAndDelete(child._id);

                continue;

            }

            finalChildren.push({

                _id: child._id,

                name: child.name,

                phone: child.phone,

                email: child.email,

                study: child.study,

                image: child.image,

                date: child.date,

                targetAmount: child.amount,

                donatedAmount,

                remainingAmount,

                status: child.status

            });

        }

        res.json(finalChildren);

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// GET SINGLE CHILD
// ==========================================

const getChildById = async (req, res) => {

    try {

        const child = await Child.findById(

            req.params.id

        );

        if (!child) {

            return res.status(404).json({

                success: false,

                message: "Child not found"

            });

        }

        res.json(child);

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};// ==========================================
// ADMIN
// GET PENDING CHILDREN
// ==========================================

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

};

// ==========================================
// ADMIN
// GET APPROVED CHILDREN
// ==========================================

const getApprovedChildren = async (req, res) => {

    try {

        const children = await Child.find({

            status: "Approved"

        }).sort({

            approvedAt: -1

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

// ==========================================
// ADMIN
// GET REJECTED CHILDREN
// ==========================================

const getRejectedChildren = async (req, res) => {

    try {

        const children = await Child.find({

            status: "Rejected"

        }).sort({

            updatedAt: -1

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

// ==========================================
// ADMIN
// APPROVE CHILD
// ==========================================

const approveChild = async (req, res) => {

    try {

        const child = await Child.findById(

            req.params.id

        );

        if (!child) {

            return res.status(404).json({

                success: false,

                message: "Child not found"

            });

        }

        child.status = "Approved";

        child.approvedBy = req.admin.email;

        child.approvedAt = new Date();

        child.rejectionReason = "";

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

};

// ==========================================
// ADMIN
// REJECT CHILD
// ==========================================

const rejectChild = async (req, res) => {

    try {

        const { reason } = req.body;

        const child = await Child.findById(

            req.params.id

        );

        if (!child) {

            return res.status(404).json({

                success: false,

                message: "Child not found"

            });

        }

        child.status = "Rejected";

        child.approvedBy = req.admin.email;

        child.approvedAt = new Date();

        child.rejectionReason = reason || "No reason provided";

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
// ==========================================
// DONOR
// GET MY REGISTERED CHILDREN
// ==========================================

const getDonorChildrenStatus = async (req, res) => {

    try {

        const login = req.params.login;

        const children = await Child.find({

            registeredBy: login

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

// ==========================================
// DELETE CHILD
// ==========================================

const deleteChild = async (req, res) => {

    try {

        const child = await Child.findByIdAndDelete(

            req.params.id

        );

        if (!child) {

            return res.status(404).json({

                success: false,

                message: "Child not found"

            });

        }

        res.json({

            success: true,

            message: "Child Deleted Successfully"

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

// ==========================================
// UPDATE CHILD
// ==========================================

const updateChild = async (req, res) => {

    try {

        const child = await Child.findByIdAndUpdate(

            req.params.id,

            req.body,

            {

                new: true

            }

        );

        if (!child) {

            return res.status(404).json({

                success: false,

                message: "Child not found"

            });

        }

        res.json({

            success: true,

            message: "Child Updated Successfully",

            child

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
// ==========================================
// GET CHILDREN REGISTERED BY DONOR
// ==========================================

const getMyChildren = async (req, res) => {

    try {

        const login = req.params.login;

        const children = await Child.find({

            registeredBy: login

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

// ==========================================
// EXPORTS
// ==========================================

module.exports = {

    registerChild,

    getAllChildren,

    getChildById,

    getPendingChildren,

    getApprovedChildren,

    getRejectedChildren,

    approveChild,

    rejectChild,

    getDonorChildrenStatus,

    deleteChild,

    updateChild,

    getMyChildren

};