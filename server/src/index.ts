import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ origin: "http://localhost:5173" })); // Vite dev server
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, message: "HELLO SEXY!" });
});

app.listen(3000, () => console.log("API on http://localhost:3000"));
