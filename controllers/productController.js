import mongoose from "mongoose";
import product from "../models/productModel.js";
import { json } from "express";

export const getAllProduct = async (req, resp) => {
  try {
    const products = await product.find();
    resp.json(products);
  } catch (error) {
    resp.status(500).json({ message: "خطا در دریافت محصولات" });
  }
};

export const createProduct = async (req, resp) => {
  try {
    await product.create(req.params.id);
    resp.json();
  } catch (error) {
    console.log(error);
  }
};

export const updateProduct = async (req, resp) => {
  try {
    await product.findByIdAndUpdate(req.params.id, req.body);
    resp.json();
  } catch (error) {}
};

export const deleteProduct = async (req, resp) => {
  try {
    await product.findByIdAndDelete(req.params.id);
    resp.json();
  } catch (error) {}
};
