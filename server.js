import dotenv from "dotenv";
import express from "express";
import connectDB from "./config/db.js";
import todosRoutes from "./routes/todoRoutes.js ";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(express.json());

app.use("/api/todos", todosRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Todo API is running" });
});

app.listen(PORT, () => {
  console.log(`This application is running on http://localhost:${PORT}`);
});
