import express from "express";

import cors from "cors";

import helmet from "helmet";

import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

app.use(express.json({
  limit: "1mb"
}));

app.get("/", (req, res) => {

  res.json({
    name: "PrepEdge API",
    status: "Running"
  });

});

app.use("/api/users", userRoutes);

export default app;