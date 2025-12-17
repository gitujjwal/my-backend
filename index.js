const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// Allow requests from anywhere (we will lock this down later)
app.use(cors());

app.get('/', (req, res) => {
    res.send('Hello! My Backend is live!');
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});