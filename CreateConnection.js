const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

async function connect() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");
    await client.close();
    console.log("Connection closed");
  } catch (err) {
    console.error("Connection failed", err);
  }
}

connect();