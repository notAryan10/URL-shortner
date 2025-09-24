import { nanoid } from "nanoid";
import urlModel from "../models/url.js";

export async function generateShortUrl(req, res) {
    try {
        const { originalUrl } = req.body;
        if (!originalUrl) {
            return res.status(400).send("Long URL is required")
        }

        const shortId = nanoid(10);
        const newData = new urlModel({ originalUrl, shortId });
        await newData.save();

        res.status(200).send({ shortUrl: `${req.protocol}://${req.get("host")}/${shortId}` });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error");
    }
}