const express = require('express');
const router = express.Router();
const User = require('../models/User');

// GET /api/users — frontend form mein authorId pick karne ke liye
router.get('/', async (req, res) => {
  try {
    const users = await User.find().select('_id name email');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
