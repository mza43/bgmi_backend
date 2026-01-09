require("dotenv").config();
const { MongoClient } = require("mongodb");

(async function () {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error("MONGO_URI not set");
    process.exit(1);
  }
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const dbName =
      new URL(uri).pathname.replace("/", "") ||
      process.env.MONGO_DB_NAME ||
      "bgmidb";
    const db = client.db(dbName);
    const products = db.collection("products");
    const list = [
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
    for (const p of list) {
      const res = await products.updateOne(
        { sku: p.sku },
        { $set: p },
        { upsert: true }
      );
      console.log("Upserted", p.sku, "result:", res.result || res);
    }
    const count = await products.countDocuments();
    console.log("Products now:", count);
    const docs = await products
      .find()
      .project({ sku: 1, name: 1, price: 1 })
      .toArray();
    console.log(JSON.stringify(docs, null, 2));
    await client.close();
    process.exit(0);
  } catch (err) {
    console.error("ERR", err && err.message ? err.message : err);
    try {
      await client.close();
    } catch (e) {}
    process.exit(1);
  }
})();
