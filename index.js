import express from "express";
import dotenv from "dotenv";
import connectToDB from "./config/db.js";
import urlRouter from "./routes/new.js";
import { redirectToUrl } from "./controllers/ShortUrl.js";

dotenv.config();

const app = express();
const port = process.env.PORT;
app.use(express.json())

app.use("/api/url", urlRouter); 
app.get("/:shortId", redirectToUrl);


    connectToDB();
    app.listen(port, () =>
      console.log(`Server running on port ${port}`)
    );

