import express from "express";
import dotenv from "dotenv";
import connectToDB from "./config/db.js";
import apiRouter from "./routes/apiRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use("/data", apiRouter);

(async () => {
  await connectToDB();
  app.listen(port, () => console.log(`🚀 Server running on port ${port}`));
})();
