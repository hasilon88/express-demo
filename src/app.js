import express from "express";
import Database from "better-sqlite3";
import { config } from "./configs/config.js";

const db = new Database(config.DATABASE_FILE_PATH)
const app = express();

app.get("/", (req, res) => {
  res.send("Hello world!");
});

app.listen(config.PORT, () => {
  console.log(`Server running on http://localhost:${config.PORT}`);
});