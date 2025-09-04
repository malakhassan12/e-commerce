require("dotenv").config();

const mongoose = require("mongoose");

mongoose
  .connect(
    `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.zjx13yg.mongodb.net/ecommerce`,
    {
      // dbName: "ecommerce",
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  )
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ DB Connection Error:", err));
const Schema = mongoose.Schema;

const newSchema = new Schema({
  firstName: String,
  secondName: String,
  email: { type: String, unique: true },
  pass: String,
  phone: String,
});

const Sign = mongoose.model("signUp", newSchema);

module.exports = Sign;
