const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

async function insertMultiple() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("deepika");
    const collection = db.collection("users");

    
    const documents = [
      { name: "Muthu", age: 25, city: "Chennai" },
      { name: "Gayathri", age: 24, city: "Madurai" },
      { name: "Karthik", age: 28, city: "Coimbatore" }
    ];

    
    const result = await collection.insertMany(documents);

    console.log(`${result.insertedCount} documents inserted`);
    console.log("Inserted IDs:", result.insertedIds);

    await client.close();
    console.log("Connection closed");
  } catch (err) {
    console.error("Error inserting documents:", err);
  }
}

insertMultiple();
