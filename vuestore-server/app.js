const express = require('express');
const app = express();
const path = require('path')
const cors = require('cors');
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/img', express.static(path.join(__dirname, './public/img')))
app.use(cors());

app.use(cors({
    origin: 'http://localhost:8080'
}));

// databse
const db = require('./app/models');
db.mongoose.connect(db.url, {
}).then(() => {
    console.log('Connected to the database!');
}).catch(err => {
    console.log('Cannot connect to the database!', err);
    process.exit();
});


// Define a simple route
app.get('/', (req, res) => {
    res.send('Welcome to the Vue Store API!');
});

require('./app/routes/productRoute')(app)
require('./app/routes/orderRoute')(app)

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
