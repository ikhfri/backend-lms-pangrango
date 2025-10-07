import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import classRoutes from "./routes/class.routes";

const app = express();

app.use(cors());
app.use(express.json());


app.use("/auth", authRoutes);
app.use("/class",classRoutes );

app.get("/", (req, res) => {
  res.send("Learning Platform API running ✅");
});

export default app;
