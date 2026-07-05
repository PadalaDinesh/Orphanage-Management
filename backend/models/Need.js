const mongoose = require("mongoose");

const needSchema = new mongoose.Schema(
{
    organizationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
        required: true
    },

    organizationName: {
        type: String,
        required: true
    },

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    targetAmount: {
        type: Number,
        required: true
    },

    // NEW FIELD
    donatedAmount: {
        type: Number,
        default: 0
    },

    deadline: {
        type: Date,
        required: true
    }
},
{
    timestamps: true
});

module.exports = mongoose.model("Need", needSchema);    