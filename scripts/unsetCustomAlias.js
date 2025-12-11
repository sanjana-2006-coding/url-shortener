// scripts/unsetCustomAlias.js
const mongoose = require('mongoose');
require('dotenv').config();

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to DB');

    const col = mongoose.connection.db.collection('urls');
    const res = await col.updateMany(
      { customAlias: null },
      { $unset: { customAlias: "" } }
    );
    console.log('Updated documents:', res.modifiedCount);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
})();
