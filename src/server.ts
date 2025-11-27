import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import routes from "./route/route";
import { DBConnect } from "./db/mongo";
import path from "path";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(DBConnect);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api", routes);

app.get("/", (req, res) => {
    return res.json("Serveur bien démarré");
});

// On lance le serveur SEULEMENT EN LOCAL
if (process.env.NODE_ENV !== "production") {
    app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
}

export default app;
