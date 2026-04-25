import Story from '../models/storyModel.js';

// @desc    Fetch all stories
// @route   GET /api/stories
// @access  Public
const getStories = async (req, res) => {
  const stories = await Story.find({}).sort({ createdAt: -1 });
  res.json(stories);
};

// @desc    Fetch single story
// @route   GET /api/stories/:id
// @access  Public
const getStoryById = async (req, res) => {
  const story = await Story.findById(req.params.id);

  if (story) {
    res.json(story);
  } else {
    res.status(404).json({ message: 'Story not found' });
  }
};

// @desc    Create a story
// @route   POST /api/stories
// @access  Private/Admin
const createStory = async (req, res) => {
  const { title, animalName, description, image } = req.body;

  const story = new Story({
    title,
    animalName,
    description,
    image,
  });

  const createdStory = await story.save();
  res.status(201).json(createdStory);
};

// @desc    Update a story
// @route   PUT /api/stories/:id
// @access  Private/Admin
const updateStory = async (req, res) => {
  const { title, animalName, description, image } = req.body;

  const story = await Story.findById(req.params.id);

  if (story) {
    story.title = title || story.title;
    story.animalName = animalName || story.animalName;
    story.description = description || story.description;
    story.image = image || story.image;

    const updatedStory = await story.save();
    res.json(updatedStory);
  } else {
    res.status(404).json({ message: 'Story not found' });
  }
};

// @desc    Delete a story
// @route   DELETE /api/stories/:id
// @access  Private/Admin
const deleteStory = async (req, res) => {
  const story = await Story.findById(req.params.id);

  if (story) {
    await Story.deleteOne({ _id: story._id });
    res.json({ message: 'Story removed' });
  } else {
    res.status(404).json({ message: 'Story not found' });
  }
};

// @desc    User submits a story (not admin-only)
// @route   POST /api/stories/submit
// @access  Private (any logged in user)
const submitStory = async (req, res) => {
  const { title, animalName, description, image } = req.body;

  if (!title || !animalName || !description || !image) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const story = new Story({
    title,
    animalName,
    description,
    image,
    submittedBy: req.user.name,
  });

  const createdStory = await story.save();
  res.status(201).json(createdStory);
};

export { getStories, getStoryById, createStory, updateStory, deleteStory, submitStory };
