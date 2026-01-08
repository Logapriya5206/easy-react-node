const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/message", (req, res) => {
  res.json({
    reply: "Message received: " + req.body.text
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});