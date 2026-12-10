import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  Price: { type: Number, required: true },
});

const product = mongoose.model("products", productSchema);
export default product;
