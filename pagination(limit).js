const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

async function getPaginatedUsers() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("deepika");
    const collection = db.collection("users");

    
    const pageNumber = 3;
    const pageSize = 5;

 
    const users = await collection.find()
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize)
      .toArray();

    console.log(`Page ${pageNumber} (showing ${pageSize} users per page):`);
    console.log(users);

    await client.close();
    console.log("Connection closed");
  } catch (err) {
    console.error("Error:", err);
  }
}

getPaginatedUsers();
