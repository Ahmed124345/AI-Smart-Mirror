const Friend = require('../models/Friend');

// Get all friends
exports.getAllFriends = async (req, res) => {
  try {
    const friends = await Friend.find().sort({ createdAt: -1 });
    res.json(friends);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single friend
exports.getFriendById = async (req, res) => {
  try {
    const friend = await Friend.findById(req.params.id);
    if (!friend) return res.status(404).json({ error: 'Friend not found' });
    res.json(friend);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create friend
exports.createFriend = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    const friend = new Friend({ name, email, phone });
    await friend.save();
    res.status(201).json(friend);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update friend
exports.updateFriend = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const friend = await Friend.findByIdAndUpdate(
      req.params.id,
      { name, email, phone },
      { new: true, runValidators: true }
    );
    if (!friend) return res.status(404).json({ error: 'Friend not found' });
    res.json(friend);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete friend
exports.deleteFriend = async (req, res) => {
  try {
    const friend = await Friend.findByIdAndDelete(req.params.id);
    if (!friend) return res.status(404).json({ error: 'Friend not found' });
    res.json({ message: 'Friend deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
