import express from "express";
import dotenv from "dotenv";
import connectToDB from "./config/db.js";
import urlRouter from "./routes/new.js";

dotenv.config();

const app = express();
const port = process.env.PORT;
app.use(express.json())

app.use("/api/url", urlRouter); 

(async () => {
  try {
    await connectToDB();
    app.listen(port, () =>
      console.log(`Server running on port ${port}`)
    );
  } catch (err) {
    console.error("Failed to connect to DB. Server not started.");
  }
})();

