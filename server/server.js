require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskRoutes = require('./routes/tasks');

const app = express();
app.use(cors());
app.use(express.json()); // Allows server to accept JSON data


const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully!'))
  .catch(err => console.error(err));

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.use('/api/tasks', taskRoutes);

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));