const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware (JSON body read karva mate)
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb+srv://Rutvi_Parakhiya_01:rutvi007@cluster0.pbaabxk.mongodb.net/?appName=Cluster0')
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Root Route
app.get("/", (req, res) => {
  res.send("🚀 Express server is running");
});

// User Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    minlength:[2, "Name must be at least 2 characters"],
    trim:true
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    lowercase:true,
    unique: true
  },
  password:{
    type: String,
    required: [true, "Password is required"],
    minlength:[6, "Password must be at least 6 characters"]
  },
  role:{
    type:String,
    enum:["Student", "Mentor", "Admin"],
    default:"Student"
  }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

// Create User (POST)
app.post("/users", async (req, res) => {
  try {
    const user = new User(req.body);
    const savedUser = await user.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get User by ID (GET)
app.get("/users/:id", async (req, res) => {
  try {
    const users = await User.findById(req.params.id);
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params
      .id,
      req.body,
      { new: true, runValidators: true }
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params
      .id,
      req.body,
      { new: true, runValidators: true }
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Server Start
app.listen(3000, () => {
  console.log("Server started on port 3000");
});
