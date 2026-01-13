const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

async function updateData() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("deepika");
    const collection = db.collection("users");

   
    const result = await collection.updateOne(
      { name: "Muthu" }, // filter
      { $set: { age: 30, city: "Bangalore" } } // update
    );

    console.log(`${result.modifiedCount} document(s) updated`);

    await client.close();
    console.log("Connection closed");
  } catch (err) {
    console.error("Error updating document:", err);
  }
}

updateData();
