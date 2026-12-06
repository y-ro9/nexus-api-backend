const express = require('express');
const router = express.Router();
const multer = require('multer');
const cloudinary = require('../cloudinary');
const Post = require('../models/Post');
require('../models/User');

// Multer: memory storage (buffer) — Cloudinary pe stream karenge
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image files are allowed'), false);
  },
});

// Helper: buffer → Cloudinary URL
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'sprint11/posts', resource_type: 'image' },
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
    stream.end(buffer);
  });
};

// POST /api/posts — Create (with optional image)
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { title, content, authorId } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const postData = { title, content };

    // Valid ObjectId ho tabhi set karo
    if (authorId && /^[a-fA-F0-9]{24}$/.test(authorId)) {
      postData.authorId = authorId;
    }

    // Image upload — Cloudinary pe stream
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);
      postData.imageUrl = result.secure_url;
    }

    const post = await Post.create(postData);
    const populated = await post.populate('authorId', 'name email');
    res.status(201).json(populated);
  } catch (err) {
    console.error('POST /api/posts error:', err);
    res.status(400).json({ error: err.message });
  }
});

// GET /api/posts — All posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('authorId', 'name email')
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/posts/top/recent — SPECIFIC route PEHLE
router.get('/top/recent', async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .limit(3)
      .populate('authorId', 'name email');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/posts/:id — DYNAMIC route BAAD mein
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('authorId', 'name email');
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/posts/:id
router.delete('/:id', async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json({ message: 'Post deleted', post });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
