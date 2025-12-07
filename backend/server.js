const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const app = express();
const port = 4000;

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

app.get('/api/messages', (req, res) => {
    res.json({ message: 'Hello from Express Backend!' });
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server running on http://localhost:${port}`);
    });
}

module.exports = app;
