import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { MongoClient } from "mongodb";
const port = process.env.PORT || 5000;
const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());
const client = new MongoClient(process.env.MONGODB_URI);

export async function connectToMongoDB() {
  try {
    await client.connect();
    const db = client.db("wanderlust");
    const destinationColl = db.collection("destinations");
    app.get("/", async (req, res) => {
      res.send("Home");
    });
    app.get("/destinations", async (req, res) => {
      const result = await destinationColl.find().toArray();
      res.send(result);
    });
    app.post("/destinations", async (req, res) => {
      const newDestination = req.body;
      const destination = await destinationColl.insertOne(newDestination);
      res.send(destination);
    });

    return client;
  } catch (err) {
    console.dir(err);
  }
}
// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}
connectToMongoDB();

app.listen(port, () => {
  console.log(`Server running on ${port}`);
});
