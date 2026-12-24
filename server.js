const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const db = new Database("offgrid.db");

app.use(express.static("."));
app.use("/resources", express.static("resources"));

app.get("/api/resources", (req, res) => {
    const resources = db.prepare("SELECT * FROM resources").all();
    res.json(resources);
});

app.listen(3000, () => {
    console.log("OFFGRID server running on port 3000");
});
