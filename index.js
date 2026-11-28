import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { MongoClient, ObjectId } from "mongodb";
const port = process.env.PORT || 5000;
const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());
const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("wanderlust");
const destinationColl = db.collection("destinations");
const bookingColl = db.collection("bookings");

export async function connectToMongoDB() {
  try {
    await client.connect();
    app.get("/", async (req, res) => {
      res.send("Home");
    });
    app.get("/destinations", async (req, res) => {
      const result = await destinationColl.find().toArray();
      res.send(result);
    });
    app.get("/destinations/:id", async (req, res) => {
      const { id } = req.params;
      const query = { _id: new ObjectId(id) };
      const result = await destinationColl.findOne(query);
      res.send(result);
    });
    app.post("/destinations", async (req, res) => {
      const newDestination = req.body;
      const destination = await destinationColl.insertOne(newDestination);
      res.send(destination);
    });
    app.patch("/destinations/:id", async (req, res) => {
      const { id } = req.params;
      const updatedData = req.body;
      const query = { _id: new ObjectId(id) };
      const updatedDestination = await destinationColl.updateOne(query, {
        $set: updatedData,
      });
      res.json(updatedDestination);
    });

    app.get("/booking", async (req, res) => {
      const result = await bookingColl.find().toArray();
      res.send(result);
    });
    app.post("/booking", async (req, res) => {
      const newBook = req.body;
      const booking = await bookingColl.insertOne(newBook);
      res.send(booking);
    });
    app.get("/booking/:userId", async (req, res) => {
      const { userId } = req.params;
      const query = { userId };
      const result = await bookingColl.find(query).toArray();
      res.json(result);
    });
    app.delete("/booking/:bookId", async (req, res) => {
      const { bookId } = req.params;
      const query = { _id: new ObjectId(bookId) };
      const result = await bookingColl.deleteOne(query);
      res.json(result);
    });
    app.delete("/destinations/:id", async (req, res) => {
      const { id } = req.params;
      const query = { _id: new ObjectId(id) };
      const result = await destinationColl.deleteOne(query);
      res.json(result);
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
