// migrate-mongo config
const path = require("path");
require("dotenv").config({ path: path.resolve(process.cwd(), ".env") });

module.exports = {
  mongodb: {
    url: process.env.MONGO_URI || "mongodb://localhost:27017/bgmidb",
    databaseName: process.env.MONGO_DB_NAME || "bgmidb",
    options: {},
  },
  migrationsDir: path.resolve("migrations"),
  changelogCollectionName: "migrations_changelog",
};
