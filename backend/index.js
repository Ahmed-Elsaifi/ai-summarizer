import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import apiRoutes from "./routes/api.js";
import { statusText } from "./utils/statusText.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", apiRoutes); // الرابط هيبقى http://localhost:3000/api/summarize
// الـ Error Handler ده لازم يكون آخر حاجة في الملف
app.use((error, req, res, next) => {
    res.status(error.statusCode || 500).json({
        status: error.statusText || "error",
        message: error.message || "Internal Server Error"
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server organized and running at http://localhost:${PORT}`);
});