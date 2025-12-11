const mongoose = require("mongoose");
require("dotenv").config();

async function dropIt() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected.");

    const result = await mongoose.connection.db.collection("urls").dropIndex("customAlias_1");
    console.log("Dropped index:", result);

    process.exit(0);
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
}

dropIt();
