
// import { MongoClient } from 'mongodb';


// let url = "mongodb://localhost:27017/muthu1";

// MongoClient.connect(url, function(err, db) {
//   if (err) throw err;
//   console.log(err);
//   console.log("Database created!");
//   db.close();
// });

// const { MongoClient } = require('mongodb');

// // Connection URL (no database name here)
// const url = "mongodb://localhost:27017";
// const dbName = "muthu"; // This is your DB name

// MongoClient.connect(url, function(err, client) {
//   if (err) throw err;

//   const db = client.db(dbName);
//   console.log(" Connected to MongoDB!");

//   // Insert a test document to actually create the DB
//   db.collection("users").insertOne({ name: "Muthu", age: 25 }, function(err, res) {
//     if (err) throw err;
//     console.log(" 1 document inserted");

//     client.close(); // Always close the connection
//   });
// });

const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

async function connect() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");
    client.close();
  } catch (err) {
    console.error("Connection failed", err);
  }
}

connect();

