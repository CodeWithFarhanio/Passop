import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import Password from "../backend/models/password.js";

const app = express();

app.use(cors());
app.use(express.json());

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  await mongoose.connect(process.env.MONGODB_URI);
};

// CREATE
app.post("/api/password", async (req, res) => {
  try {
    await connectDB();

    const newPassword = new Password(req.body);
    await newPassword.save();

    res.json({
      success: true,
      message: "Password saved successfully",
    });
  } catch (err) {
    console.error("POST /api/password:", err);

    res.status(500).json({
      success: false,
      message: "Failed to save password",
    });
  }
});

// GET
app.get("/api/password", async (req, res) => {
  try {
    await connectDB();

    const passwords = await Password.find();

    res.json(passwords);
  } catch (err) {
    console.error("GET /api/password:", err);

    res.status(500).json({
      success: false,
      message: "Failed to fetch passwords",
    });
  }
});

// DELETE
app.delete("/api/password/:id", async (req, res) => {
  try {
    await connectDB();

    const deletedPassword = await Password.findByIdAndDelete(
      req.params.id
    );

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
    console.error("DELETE /api/password/:id:", err);

    res.status(500).json({
      success: false,
      message: "Failed to delete password",
    });
  }
});

// UPDATE
app.put("/api/password/:id", async (req, res) => {
  try {
    await connectDB();

    const updatedPassword = await Password.findByIdAndUpdate(
      req.params.id,
      {
        website: req.body.website,
        username: req.body.username,
        password: req.body.password,
      },
      {
        new: true,
      }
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
    console.error("PUT /api/password/:id:", err);

    res.status(500).json({
      success: false,
      message: "Failed to update password",
    });
  }
});

export default app;