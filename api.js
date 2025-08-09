const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const {LocalStorage} = require("node-localstorage");

const localstorage = new LocalStorage('./temp');

const app = express();
const port = 5000;


app.use(cors());
app.use(bodyParser.json({limit: '10mb'}));


app.post('/api/submit', async (req, res) => {
    const { name, username, age, image } = req.body;
    console.log("Received data:", { name, username, age, image });
    if (!image) {
        return res.status(400).json({ error: "Image missing" });
    }
    localstorage.setItem('formData', JSON.stringify({ name, username, age, image }));
    console.log("stored data:", localstorage.getItem('formData'));
    res.json({ message: "Data received successfully", data: { name, username, age, image } });
});
app.get('/api/get', (req, res) => {
    const storedData = localstorage.getItem('formData');
    if (!storedData) {
        return res.status(404).json({ error: "No data found" });
    }
    res.json(JSON.parse(storedData));
});
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});