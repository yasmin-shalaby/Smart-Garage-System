var express = require("./public/node_modules/express");
var morgan = require("./public/node_modules/morgan");
const { MongoClient } = require("./public/node_modules/mongodb");

const url = "mongodb://127.0.0.1:27017/";
const dbname = "Grege"; // ... Write your database name ...
const collName = "devises"; // ... Write your collection name ...

var hostname = "localhost";
var port = 3000;

var app = express();

var devID;
var db;

// Connect to MongoDB
async function connectDB() {
  // ... Create MongoClient and connect to MongoDB ...

  const client = new MongoClient(url);
  await client.connect();

  console.log("Connected correctly to MongoDB server");

  db = client.db(dbname);

  // ... Find existing device ...
  var docs = await db.collection("devises").find({}).toArray();

  if (docs.length != 0) {
    console.log("Found Documents:", docs);
    devID = docs[0]._id;
  } else {
    const doc = { name: "gate", state: "not updated", id: "123" };
    const insertResult = await db.collection("devises").insertOne(doc);
    console.log("Insert Document:", insertResult.insertedId);
    devID = insertResult.insertedId;
  }

  // ... Insert device if it does not exist ...

  // ... Get the device ID ...
  //var docs = await db.collection("devises").findOne({id : "123"}).toArray();

  console.log("Device ID:", devID);
}

app.use(morgan("dev"));

app.use(express.static(__dirname + "/public"));

// // Retrieve device data *BONUS*
// app.get('/device', async function (req, res) {
//     // ... Retrieve the device from MongoDB ...

//     // ... Send the device information as JSON ...

// });


app.get("/device", async function (req, res) {
  const device = await db.collection("devises").findOne({ id: "123" });

  res.json(device);
});


// Update device status: ON
// app.post('/SysON', async function (req, res) {

// ... Update the device status to "ON" ...
app.post("/SysON", async function (req, res) {
  const updateResult = await db
    .collection("devises")
    .updateOne({ id: "123" }, { $set: { state: "ON" } });

  console.log("System ON");
  res.send("System terned ON Successfully");
});

// Update device status: OFF
app.post("/SysOFF", async function (req, res) {
  const updateResult = await db
    .collection("devises")
    .updateOne({ id: "123" }, { $set: { state: "OFF" } });

  console.log("System OFF");
  res.send("System Stopped Successfully");
});
// });

// Start server after successful database initialization
connectDB()
  .then(function () {
    // ... Start the server ...
    app.listen(port, hostname, function () {
      console.log(`Server running at http://${hostname}:${port}/`);
    });
  })
  .catch(function (err) {
    console.error("MongoDB Connection Error:", err);
  });
