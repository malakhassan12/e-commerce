// Import express
const express = require("express");
require("dotenv").config();
const cors = require("cors");
const app = express();
const PORT = process.env.PORT;

// Middleware
app.use(cors()); // عشان React تقدر تتواصل مع Node.js
app.use(express.json()); // عشان السيرفر يفهم JSON

// // Route تجريبية
// app.get("/hello", (req, res) => {
//   res.send("Hello from Node.js backend 🚀");
// });

// app.get("/findSummation/:num1/:num2", (req, res) => {
//   let num1 = parseInt(req.params.num1);
//   let num2 = parseInt(req.params.num2);
//   let sum = num1 + num2;

//   res.send(`The summation is: ${sum}`);
// });
// app.get("/findSummation", (req, res) => {
//
//   const age = req.query.age;

//   res.send(`The summation is: ${age}`);
// });

const Sign = require("./models/sign.js");

app.post("/signup", async (req, res) => {
  try {
    const { firstName, secondName, email, pass, phone } = req.body;

    const existingUser = await Sign.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already exists" });
    }

    const user = new Sign({ firstName, secondName, email, pass, phone });
    await user.save();

    res.json({ message: "✅ User signed up successfully!" });
  } catch (error) {
    res.status(500).json({ error: "❌ Error signing up: " + error.message });
  }
});

// login route
app.post("/login", async (req, res) => {
  try {
    const { email, pass } = req.body;

    const user = await Sign.findOne({ email });

    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Email not found", type: "Email" });
    }

    if (user.pass !== pass) {
      return res
        .status(400)
        .json({ success: false, message: "Wrong password", type: "Pass" });
    }

    res
      .status(200)
      .json({
        success: true,
        message: "Login successful",
        fName: user.firstName,
        sName: user.secondName,
        phone: user.phone,
      });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.post("/update", async (req, res) => {
  try {
    const { firstName, secondName, email, pass, phone } = req.body;

    const updatedUser = await Sign.findOneAndUpdate(
      { email },
      {
        firstName,
        secondName,
        pass,
        phone,
      },
      { new: true }
    );
    res.status(200).json({ success: true, message: "Updated successful" });

    if (!updatedUser) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
