import CommunityPost from '../models/communityModel.js';

// @desc    Fetch all community posts (optionally filter by topic)
// @route   GET /api/community?topic=...
// @access  Public
const getPosts = async (req, res) => {
  try {
    const { topic } = req.query;
    let filter = {};

    if (topic && topic !== 'All Posts') {
      filter.topic = topic;
    }

    const posts = await CommunityPost.find(filter).sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a community post
// @route   POST /api/community
// @access  Private
const createPost = async (req, res) => {
  try {
    const { content, image, topic } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Content is required' });
    }

    const post = new CommunityPost({
      authorName: req.user.name,
      content,
      image: image || '',
      topic: topic || 'General',
    });

    const createdPost = await post.save();
    res.status(201).json(createdPost);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a community post
// @route   DELETE /api/community/:id
// @access  Private/Admin
const deletePost = async (req, res) => {
  try {
    const post = await CommunityPost.findById(req.params.id);

    if (post) {
      await CommunityPost.deleteOne({ _id: post._id });
      res.json({ message: 'Post removed' });
    } else {
      res.status(404).json({ message: 'Post not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export { getPosts, createPost, deletePost };
