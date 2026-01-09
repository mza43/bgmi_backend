const mongoose = require("mongoose");
const Product = require("../models/Product");
const config = require("../config");

const PRODUCTS = [
  {
    sku: "PRO-3PAY-29",
    name: "3 PAYMENTS OF $29 - Just $29 today. Split the rest over 2 easy payments.",
    price: 29.0,
    currency: "USD",
    active: true,
  },
  {
    sku: "PRO-ONE-67",
    name: "1 Payment of $67 - Pay in full today and save $20 instantly.",
    price: 67.0,
    currency: "USD",
    active: true,
  },
];

async function seed() {
  if (!config.MONGO_URI) {
    console.error("MONGO_URI is required to run seed");
    process.exit(1);
  }
  await mongoose.connect(config.MONGO_URI);
  console.log("Connected to mongo, seeding products...");

  for (const p of PRODUCTS) {
    await Product.updateOne({ sku: p.sku }, { $set: p }, { upsert: true });
    console.log("Upserted", p.sku);
  }

  console.log("Done");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
