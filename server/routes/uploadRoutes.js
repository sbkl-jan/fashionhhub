const express = require('express');
const router = express.Router();
const upload = require('../config/cloudinary');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// Route to handle product image upload to Cloudinary (Protected/Admin)
router.post('/', protect, admin, upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    res.status(200).json({
      message: 'Image uploaded successfully to Cloudinary',
      url: req.file.path,
    });
  } catch (error) {
    res.status(500).json({ message: 'Image upload failed', error: error.message });
  }
});

// Route to handle customer avatar uploads to Cloudinary (Protected/All Users)
router.post('/avatar', protect, upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    res.status(200).json({
      message: 'Avatar uploaded successfully to Cloudinary',
      url: req.file.path,
    });
  } catch (error) {
    res.status(500).json({ message: 'Avatar upload failed', error: error.message });
  }
});

module.exports = router;
