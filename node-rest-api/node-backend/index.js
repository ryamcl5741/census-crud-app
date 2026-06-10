const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const censusRoute = require('./routes/book.routes');
 
// MongoDB connection
const db = require('./database/db');
 
// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cors());
 
// Routes
app.use('/api', censusRoute);
 
// Start server
const port = process.env.PORT || 8000;
app.listen(port, () => {
  console.log('Listening on port ' + port);
});
