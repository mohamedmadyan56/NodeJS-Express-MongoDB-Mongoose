const dotenv = require('dotenv');
const express = require('express');
const mongoose = require('mongoose');
dotenv.config({ path: './config.env' });
const app = express();

// middleware
app.use(express.json());


// استيراد ال Routes
const tourRoutes = require('./routes/tourRoutes'); 
const userRoutes = require('./routes/userRoute');

// الاتصال بالـ MongoDB
const DB = process.env.DATABASE.replace('PASSWORD', process.env.DATABASE_PASSWORD);

mongoose.connect(DB)
  .then(() => console.log('DB connection successful!'))
  .catch(err => console.log('DB connection error:', err));

// استخدام ال Routes
app.use('/api/v1/tours', tourRoutes);
app.use('/users', userRoutes);

console.log(process.env);

// start server
app.listen(3000, () => console.log('server running on port 3000'));
