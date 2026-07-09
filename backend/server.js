const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const donorRoutes = require("./routes/donorRoutes");
const orphanageRoutes = require("./routes/orphanageRoutes");
const ngoRoutes = require("./routes/ngoRoutes");
const childRoutes = require("./routes/childRoutes");
const needRoutes = require("./routes/needRoutes");
const donationRoutes = require("./routes/donationRoutes");
const adminRoutes = require("./routes/adminRoutes"); // NEW

const app = express();

// =========================
// MIDDLEWARE
// =========================

app.use(cors());
app.use(express.json());

app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// =========================
// DATABASE
// =========================

mongoose.connect(process.env.MONGO_URI)

.then(() => {

    console.log("MongoDB Connected");

})

.catch((err) => {

    console.log(err);

});

// =========================
// ROUTES
// =========================

app.use("/api/donor", donorRoutes);

app.use("/api/orphanage", orphanageRoutes);

app.use("/api/ngo", ngoRoutes);

app.use("/api/needs", needRoutes);

app.use("/api/child", childRoutes);

app.use("/api/donation", donationRoutes);

// NEW ADMIN ROUTES

app.use("/api/admin", adminRoutes);

// =========================
// SERVER
// =========================

app.listen(5000, () => {

    console.log("Server Running on port 5000");

});