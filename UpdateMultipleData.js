const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

async function updateData() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("deepika");
    const collection = db.collection("users");

    
    const result = await collection.updateMany(
        { city: "Madurai" },               // filter
        { $set: { city: "Chennai" } }      // update
      );
      console.log(`${result.modifiedCount} documents updated`);

    await client.close();
    console.log("Connection closed");
  } catch (err) {
    console.error("Error updating document:", err);
  }
}

updateData();
