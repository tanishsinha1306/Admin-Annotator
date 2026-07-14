require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const User = require("./models/User");

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {

    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;

    
    const hashedPassword = await bcrypt.hash(password, 10);

    
    const existing = await User.findOne({
      username,
    });

    if (existing) {
      console.log("Admin already exists");
      process.exit();
    }


    const admin = new User({
      username,
      password: hashedPassword,
      role: "admin",
    });

    await admin.save();

    console.log("Admin Created Successfully");

    process.exit();
  })
  .catch((err) => console.log(err));