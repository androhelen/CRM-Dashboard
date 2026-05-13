import express from "express";
import mongoose from "mongoose";
import cors from "cors";


import customerRoutes from "./routes/customerRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/crmDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));


app.use("/api/customers", customerRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API Running...");
});

// Server start
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
app.get("/test", (req, res) => {
  res.send("Test working");
});