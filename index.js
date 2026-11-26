import express from "express";
import cors from "cors";
const port = process.env.PORT || 5000;
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
  res.send("Home");
});

app.listen(port, () => {
  console.log(`Server running on ${port}`);
});
