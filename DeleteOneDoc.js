const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

async function deleteDocument() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("muthu");
    const collection = db.collection("users");

    const result = await collection.deleteOne({ name: "Muthu" });

    console.log(`${result.deletedCount} document(s) deleted`);

    await client.close();
    console.log("Connection closed");
  } catch (err) {
    console.error("Error deleting document:", err);
  }
}

deleteDocument();
