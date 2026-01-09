require("dotenv").config();
const mongoose = require("mongoose");

(async () => {
  try {
    if (!process.env.MONGO_URI) throw new Error("MONGO_URI not set");
    const conn = await mongoose
      .createConnection(process.env.MONGO_URI)
      .asPromise();
    const db = conn.db;
    console.log("DB_NAME:", db.databaseName);
    const cols = await db.listCollections().toArray();
    console.log(
      "collections:",
      cols.map((c) => c.name)
    );
    await conn.close();
    process.exit(0);
  } catch (err) {
    console.error("ERR_DBINFO", err && err.message ? err.message : err);
    process.exit(1);
  }
})();
