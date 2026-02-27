import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import cors from "cors";
/* import bcrypt from "bcrypt"; */
import jwt from "jsonwebtoken";
import dotenv from "dotenv";


// Import dotenv config
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET;

// Create app on port
const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({extended: true}));

// Database config and connect
const db = new pg.Client({
  user: "postgres",
  password: "admin",
  database: "ppe-safety",
  host: "localhost",
  port: 5432
});
db.connect();





// Your routes here
app.get("/api", (req, res) => {
  console.log("[SERVER] API Route Called")
  res.json("Hello From Backend");
});


app.post("/login", async (req, res) => {
  console.log("[SERVER] Login Route Called")
  
  try {
    const {Username, Password} = req.body;
    console.log(Username, Password)


    const data = await db.query("SELECT * FROM users WHERE username = $1", [Username]);

    if (data.rows.length === 0)
      return res.status(400).json({ error: "User not found" });

    const validPassword = Password === data.rows[0].pass
    if (!validPassword)
      return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign(
      { id: data.rows[0].id },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token });
    console.log(token);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




// Root listen on port
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});