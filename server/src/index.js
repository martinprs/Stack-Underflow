import express from "express";
import "dotenv/config";
import router from "./router/router.js";

const app = express();
const PORT = process.env.PORT;

app.use(router);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});