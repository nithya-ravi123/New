const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';        // MongoDB server URL
const client = new MongoClient(url);            // MongoClient instance

async function countAge25AndAbove() {
  try {
    await client.connect();                     // Connect to MongoDB
    console.log("Connected to MongoDB");

    const db = client.db("muthu");              // Use 'muthu' database
    const collection = db.collection("users");  // Use 'users' collection

    // 👇 Count documents where age >= 25
    const count = await collection.countDocuments({ age: { $gte: 25 } });

    console.log(`Number of users with age >= 25: ${count}`);

    await client.close();                       // Close connection
    console.log("Connection closed");
  } catch (err) {
    console.error("Error:", err);
  }
}

countAge25AndAbove();
