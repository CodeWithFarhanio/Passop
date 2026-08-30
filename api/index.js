import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";

import Password from "../backend/models/password.js";

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

app.post("/api/password", async (req, res) => {
  try {
    const newPassword = new Password(req.body);
    await newPassword.save();

    res.json({
      success: true,
      message: "Password saved successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Failed to save password",
    });
  }
});

app.get("/api/password", async (req, res) => {
  try {
    const passwords = await Password.find();
    res.json(passwords);
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch passwords",
    });
  }
});

app.delete("/api/password/:id", async (req, res) => {
  try {
    const deletedPassword = await Password.findByIdAndDelete(req.params.id);

    if (!deletedPassword) {
      return res.status(404).json({
        success: false,
        message: "Password not found",
      });
    }

    res.json({
      success: true,
      message: "Password deleted successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Failed to delete password",
    });
  }
});

app.put("/api/password/:id", async (req, res) => {
  try {
    const updatedPassword = await Password.findByIdAndUpdate(
      req.params.id,
      {
        website: req.body.website,
        username: req.body.username,
        password: req.body.password,
      },
      { new: true }
    );

    if (!updatedPassword) {
      return res.status(404).json({
        success: false,
        message: "Password not found",
      });
    }

    res.json({
      success: true,
      password: updatedPassword,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Failed to update password",
    });
  }
});

export default app;