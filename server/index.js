const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();


app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json());

mongoose.connect("mongodb+srv://priyanshigahlawat9_db_user:NmKpt52nDvC73ev0@cluster0.ewjyoew.mongodb.net/erp?appName=Cluster0")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("ERP Backend Running 🚀");
});

const orderRoutes = require("./routes/orderRoutes");
app.use("/api/orders", orderRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});