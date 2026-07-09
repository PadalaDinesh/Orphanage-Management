require("dotenv").config();

const mongoose = require("mongoose");

const bcrypt = require("bcryptjs");

const Admin = require("./models/Admin");

mongoose.connect(process.env.MONGO_URI)

.then(() => {

    console.log("MongoDB Connected");

    createAdmin();

})

.catch((err) => {

    console.log(err);

});

async function createAdmin() {

    try {

        const existingAdmin = await Admin.findOne({

            email: "admin@hopebridge.com"

        });

        if (existingAdmin) {

            console.log("Admin already exists.");

            process.exit();

        }

        const hashedPassword = await bcrypt.hash(

            "Admin@123",

            10

        );

        const admin = new Admin({

            name: "HopeBridge Admin",

            email: "admin@hopebridge.com",

            password: hashedPassword,

            role: "admin"

        });

        await admin.save();

        console.log("");

        console.log("==============================");

        console.log("Admin Created Successfully");

        console.log("==============================");

        console.log("");

        console.log("Email : admin@hopebridge.com");

        console.log("Password : Admin@123");

        console.log("");

        process.exit();

    }

    catch (error) {

        console.log(error);

        process.exit();

    }

}