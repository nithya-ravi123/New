const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

async function findData() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("deepika"); 
    const collection = db.collection("users"); 
    // 🔍 Find all documents
    const users = await collection.find({}).toArray();

    console.log("Found documents:");
    console.log(users);

    await client.close();
    console.log("Connection closed");
  } catch (err) {
    console.error("Error:", err);
  }
}

findData();
