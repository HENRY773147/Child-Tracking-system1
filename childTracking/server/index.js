//server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  email: { type: String, required: true },
  safetyKey: { type: String, required: true, unique: true }
});

const User = mongoose.model('User', userSchema);

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

app.post('/api/register', async (req, res) => {
  try {
    const { name, phoneNumber, email } = req.body;
    const safetyKey = Math.floor(10000 + Math.random() * 90000).toString().slice(0, 5);
    const user = new User({ name, phoneNumber, email, safetyKey });
    await user.save();
    res.status(201).json({ message: 'Registration successful', safetyKey });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/inform', async (req, res) => {
  try {
    const { safetyKey, status, latitude, longitude } = req.body;
    if (!safetyKey.trim() || !status.trim() || !latitude || !longitude) {
      return res.status(400).json({ message: 'All fields (safetyKey, status, latitude, longitude) are required' });
    }
    const user = await User.findOne({ safetyKey });
    if (!user) {
      return res.status(404).json({ message: 'Invalid safety key' });
    }
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: 'Child Location Update',
      text: `Safety Key: ${safetyKey}\nLocation: Latitude ${latitude}, Longitude ${longitude}\nStatus: ${status}\nTime: ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })}`
    };
    await transporter.sendMail(mailOptions);
    res.json({ message: 'Location and status sent to email' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));