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
            study,
            amount,
            date
        } = req.body;

        // Check duplicate phone
        const phoneExists = await Child.findOne({ phone });

        if (phoneExists) {
            return res.status(400).json({
                success: false,
                message: "Phone already exists"
            });
        }

        // Check duplicate email
        const emailExists = await Child.findOne({ email });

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

            study,

            amount: Number(amount),

            date,

            image: req.file.filename
                

        });

        await child.save();

        res.status(201).json({

            success: true,

            message: "Child Registered Successfully",

            child

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================
// GET ALL REGISTERED CHILDREN
// ======================================
const getAllChildren = async (req, res) => {

    try {

        const children = await Child.find().sort({
            createdAt: -1
        });

        const finalChildren = [];

        for (const child of children) {

            const donatedAmount = child.donatedAmount || 0;

            const remainingAmount =
                child.amount - donatedAmount;

            // Remove child automatically if fully funded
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

                remainingAmount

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
// GET CHILD BY ID
// ==========================================
const getChildById = async (req, res) => {

    try {

        const child = await Child.findById(req.params.id);

        if (!child) {

            return res.status(404).json({

                success: false,

                message: "Child not found"

            });

        }

        res.json(child);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ==========================================
// DELETE CHILD (Optional)
// ==========================================
const deleteChild = async (req, res) => {

    try {

        await Child.findByIdAndDelete(req.params.id);

        res.json({

            success: true,

            message: "Child Deleted Successfully"

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ==========================================
// UPDATE CHILD (Optional)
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

        res.json({

            success: true,

            message: "Child Updated Successfully",

            child

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


module.exports = {

    registerChild,

    getAllChildren,

    getChildById,

    deleteChild,

    updateChild

};