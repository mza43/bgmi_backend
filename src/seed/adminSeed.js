const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const config = require("../config");

async function seedAdmin() {
  if (!config.MONGO_URI) {
    console.error("MONGO_URI is required to run seed");
    process.exit(1);
  }
  await mongoose.connect(config.MONGO_URI);
  const pw = process.env.ADMIN_PW || "password";
  const passwordHash = await bcrypt.hash(pw, 10);
  await User.updateOne(
    { email: "admin@example.com" },
    {
      $set: {
        email: "admin@example.com",
        passwordHash,
        name: "Admin",
        roles: ["admin"],
      },
    },
    { upsert: true }
  );
  console.log("Admin user upserted: admin@example.com");
  process.exit(0);
}

seedAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
