
const { MongoClient } = require('./public/node_modules/mongodb');
const url = 'mongodb://127.0.0.1:27017/';
const dbname = 'lab';
async function run() {
const client = new MongoClient(url);
await client.connect();
console.log("Connected correctly to server");

const db = client.db(dbname);
const doc = { name: "QTP", description: "SISO" };

const insertResult = await db.collection("processes").insertOne(doc);
console.log("Insert Document:", insertResult.insertedId);

var docs = await db.collection("processes").find({}).toArray();
console.log("Found Documents:", docs);

const updateResult = await db.collection("processes")
.updateOne({ name: "QTP" }, { $set: { description: "MIMO System" } });
console.log("Updated Document:", updateResult.modifiedCount);

docs = await db.collection("processes").find({}).toArray();
console.log("Found Updated Documents:", docs);

const deleteResult = await db.collection("processes")
.deleteOne({ name: "QTP", description: "MIMO System" });
console.log("Deleted Documents:", deleteResult.deletedCount);

await db.collection("processes").drop();
console.log("Dropped Collection");
await client.close();
}
run().catch(err => console.error(err));
