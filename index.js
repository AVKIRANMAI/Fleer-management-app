const express = require('express');
const cors = require('cors');
require('dotenv').config();

const logger = require('./middlewares/logger');
const notFound = require('./middlewares/notFound');

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.use('/users', require('./routes/user.routes'));
app.use('/vehicles', require('./routes/vehicle.routes'));
app.use('/trips', require('./routes/trip.routes'));
app.use('/analytics', require('./routes/analytics.routes'));

app.use(notFound);

app.listen(process.env.PORT, () =>
  console.log(`Server running on ${process.env.PORT}`)
);
