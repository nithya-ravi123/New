const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';        // MongoDB connection URL
const client = new MongoClient(url);            // MongoClient instance

async function sortUsersByAgeDescending() {
  try {
    await client.connect();                     // Connect to MongoDB
    console.log("Connected to MongoDB");

    const db = client.db("deepika");              // Use the 'muthu' database
    const collection = db.collection("users");  // Use the 'users' collection

    const users = await collection.find().sort({ age: -1 }).toArray();

    console.log("Users sorted by age (descending):");
    console.log(users);

    await client.close();                       // Close the connection
    console.log("Connection closed");
  } catch (err) {
    console.error("Error:", err);
  }
}

sortUsersByAgeDescending();
