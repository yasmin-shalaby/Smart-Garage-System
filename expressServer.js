
var express = require("./public/node_modules/express");
var morgan = require("./public/node_modules/morgan");
const { MongoClient } = require("./public/node_modules/mongodb");

const url = "mongodb://127.0.0.1:27017/";
const dbname = "Grege";
const collName = "devises";

var hostname = "localhost";
var port = 3000;

var app = express();

var db;
var client;

app.use(morgan("dev"));
app.use(express.static(__dirname + "/public"));

// Connect to MongoDB
async function connectDB() {
  client = new MongoClient(url);

  await client.connect();

  console.log("Connected correctly to MongoDB server");

  db = client.db(dbname);

  // Find the device
  var device = await db.collection(collName).findOne({ id: "123" });

  // Insert device if it does not exist
  if (!device) {
    const doc = {
      name: "gate",
      state: "not updated",
      id: "123"
    };

    const insertResult = await db.collection(collName).insertOne(doc);

    console.log("Insert Document:", insertResult.insertedId);
  } else {
    console.log("Found Device:", device);
  }

  console.log("Device ID:", "123");
}

// Retrieve device data
app.get("/device", async function (req, res) {
  try {
    const device = await db.collection(collName).findOne({ id: "123" });

    if (!device) {
      return res.status(404).send("Device not found");
    }

    res.json(device);

  } catch (err) {
    console.error(err);
    res.status(500).send("Unable to retrieve device status");
  }
});

// Update device status: ON
app.post("/SysON", async function (req, res) {
  try {
    const updateResult = await db.collection(collName).updateOne(
      { id: "123" },
      { $set: { state: "ON" } }
    );

    if (updateResult.matchedCount === 0) {
      return res.status(404).send("Device not found");
    }

    console.log("System ON");
    res.send("System turned ON Successfully");

  } catch (err) {
    console.error(err);
    res.status(500).send("Unable to turn system ON");
  }
});

// Update device status: OFF
app.post("/SysOFF", async function (req, res) {
  try {
    const updateResult = await db.collection(collName).updateOne(
      { id: "123" },
      { $set: { state: "OFF" } }
    );

    if (updateResult.matchedCount === 0) {
      return res.status(404).send("Device not found");
    }

    console.log("System OFF");
    res.send("System turned OFF Successfully");

  } catch (err) {
    console.error(err);
    res.status(500).send("Unable to turn system OFF");
  }
});

// Start server after successful database connection
connectDB()
  .then(function () {
    app.listen(port, hostname, function () {
      console.log(`Server running at http://${hostname}:${port}/`);
    });
  })
  .catch(function (err) {
    console.error("MongoDB Connection Error:", err);
  });
