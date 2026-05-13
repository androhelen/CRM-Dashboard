import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  company: String
});

export default mongoose.model("Customer", customerSchema);