require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User");

async function resetAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const hashedPassword = await bcrypt.hash("Admin123", 10);

    const admin = await User.findOne({ role: "admin" });

    if (!admin) {
      console.log("❌ Admin user not found");
      process.exit();
    }

    admin.username = "admin";
    admin.password = hashedPassword;

    await admin.save();

    console.log("✅ Admin username/password reset successfully");
    console.log("Username: admin");
    console.log("Password: Admin123");

    process.exit();

  } catch (err) {
    console.log(err);
    process.exit();
  }
}

resetAdmin();