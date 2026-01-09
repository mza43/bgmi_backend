const mongoose = require("mongoose");
const app = require("./app");
const config = require("./config");

const PORT = config.PORT || 4000;

async function start() {
  try {
    if (!config.MONGO_URI) {
      console.warn(
        "MONGO_URI not set — skipping mongoose connect (some endpoints may fail)"
      );
    } else {
      await mongoose.connect(config.MONGO_URI);
      console.log("Connected to MongoDB");
    }

    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  } catch (err) {
    console.error("Failed to start app", err);
    process.exit(1);
  }
}

start();
