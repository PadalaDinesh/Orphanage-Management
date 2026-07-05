const mongoose = require("mongoose");

const organizationSchema = new mongoose.Schema(
{
    orphanageName: {
        type: String,
        required: true
    },

    personName: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true,
        unique: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    otp: {
        type: Number,
        default: null
    },

    otpExpiry: {
        type: Number,
        default: null
    }

},
{
    timestamps: true
});

module.exports = mongoose.model("Organization", organizationSchema);