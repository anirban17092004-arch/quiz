const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const questionRoutes = require('./routes/questionRoutes')

 dotenv.config();


const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect(
  process.env.MONGO_URI ||
  "mongodb+srv://arnabm1979:anirban123@cluster0.d7l9o2n.mongodb.net/mydatabase?retryWrites=true&w=majority", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err));



app.use('/api/questions', questionRoutes);


app.listen(3001, () => {
  console.log("Server listening on http://127.0.0.1:3001/");
});