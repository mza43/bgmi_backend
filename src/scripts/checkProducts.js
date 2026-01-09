require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("../models/Product");

(async function () {
  try {
    if (!process.env.MONGO_URI) throw new Error("MONGO_URI not set in .env");
    await mongoose.connect(process.env.MONGO_URI);
    const count = await Product.countDocuments();
    const docs = await Product.find().select("sku name price active").lean();
    console.log("PRODUCT_COUNT:", count);
    console.log(JSON.stringify(docs, null, 2));
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error(
      "ERROR_CHECK_PRODUCTS",
      err && err.message ? err.message : err
    );
    process.exit(1);
  }
})();
