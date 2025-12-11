// scripts/listIndexes.js
const mongoose = require("mongoose");
require("dotenv").config();

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const indexes = await mongoose.connection.db.collection("urls").indexes();
    console.log("Indexes for collection 'urls':");
    console.dir(indexes, { depth: null });
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("Error listing indexes:", err);
    process.exit(1);
  }
})();
