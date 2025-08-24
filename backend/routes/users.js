const express = require('express');
const User = require('../models/User');

const router = express.Router();


router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate('orders');
    if (!user) return res.status(404).json({ msg: 'User not found' });
    res.json(user);
  } catch (err) {
    console.error('Get user error:', err);
    res.status(500).json({ msg: 'Failed to fetch user' });
  }
});


router.put('/:id', async (req, res) => {
  try {
    const { name, contact, photo } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, contact, photo },
      { new: true }
    ).populate('orders');
    if (!user) return res.status(404).json({ msg: 'User not found' });
    res.json(user);
  } catch (err) {
    console.error('Update user error:', err);
    res.status(500).json({ msg: 'Failed to update user' });
  }
});

module.exports = router;
