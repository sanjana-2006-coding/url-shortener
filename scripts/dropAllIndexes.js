const mongoose = require("mongoose");
require("dotenv").config();

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected.");

    const result = await mongoose.connection.db.collection("urls").dropIndexes();
    console.log("All indexes dropped:", result);

    process.exit(0);
  } catch (err) {
    console.error("Error:", err);
    process.exit(1);
  }
})();
