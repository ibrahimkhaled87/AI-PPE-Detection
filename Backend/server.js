import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import cors from "cors";
/* import bcrypt from "bcrypt"; */
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';


// Import dotenv config
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET;

// Convert import.meta.url to __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// Create app on port
const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({extended: true}));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// Database config and connect
const db = new pg.Client({
  user: "postgres",
  password: "admin",
  database: "ppe-safety",
  host: "localhost",
  port: 5432
});
db.connect();




// Automatic read from JSON and insert into db
async function insertDataFromJSON() {
  try {
    const jsonData = fs.readFileSync('json/20260228.json', 'utf-8');
    const data = JSON.parse(jsonData);

    for (const log of data) {
      await db.query(
        'INSERT INTO incident_log (datestamp, preview, zone, violation, confidence, severity, status) VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT DO NOTHING',
        [log.datestamp, log.preview, log.zone, log.violation, log.confidence, log.severity, log.status]
      );
    }

    console.log('Data inserted successfully');
  } catch (err) {
    console.error('Error inserting data:', err);
  }
}

/*Call once on server start*/
insertDataFromJSON();

/*Optional: call every hour (3600000 ms)*/
setInterval(insertDataFromJSON, 3600000);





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


app.get("/incident_log", async(req, res) => {
  console.log("[SERVER] incident_log Route Called.");
  const data = await db.query("SELECT * FROM incident_log");
  res.json(data.rows);
})



// Root listen on port
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});