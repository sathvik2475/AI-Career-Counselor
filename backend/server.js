import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import counselorRoutes from "./routes/counselor.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

// 🔴 ADD THIS LINE
app.use(express.urlencoded({ extended: true }));

app.use(express.json());

app.use("/api/counselor", counselorRoutes);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
