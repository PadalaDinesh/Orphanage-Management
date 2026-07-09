const mongoose = require("mongoose");

const childSchema = new mongoose.Schema({

  name:{
    type:String,
    required:true
  },

 phone:{
    type:String,
    required:true,
    unique:true
  },

  email:{
    type:String,
    required:true,
    unique:true
  },

  study:{
    type:String,
    required:true
  },
  
 image: {
    type: String,
    default: ""
},
  amount:{
    type:Number,
    required:true
  },
  date:{
    type:Date,
    required:true
  },
  donatedAmount: {
    type: Number,
    default: 0
},status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
},
registeredBy: {
    type: String,
    required: true
},

approvedBy: String,

approvedAt: Date,

rejectionReason: String

});

module.exports =
mongoose.model("Child", childSchema);
