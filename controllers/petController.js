import Pet from '../models/petModel.js';

// @desc    Fetch all pets
// @route   GET /api/pets
// @access  Public
const getPets = async (req, res) => {
  const keyword = req.query.keyword
    ? {
      breed: {
        $regex: req.query.keyword,
        $options: 'i',
      },
    }
    : {};

  const categoryFilter = req.query.category && req.query.category !== 'All'
    ? { category: req.query.category }
    : {};

  const pets = await Pet.find({ ...keyword, ...categoryFilter });
  res.json(pets);
};

// @desc    Fetch single pet
// @route   GET /api/pets/:id
// @access  Public
const getPetById = async (req, res) => {
  const pet = await Pet.findById(req.params.id);

  if (pet) {
    res.json(pet);
  } else {
    res.status(404).json({ message: 'Pet not found' });
  }
};

// @desc    Create a pet
// @route   POST /api/pets
// @access  Private/Admin
const createPet = async (req, res) => {
  const { name, breed, age, price, images, category, gender, location, description, status } = req.body;

  const pet = new Pet({
    name, breed, age, price, images, category, gender, location, description, status,
  });

  const createdPet = await pet.save();
  res.status(201).json(createdPet);
};

// @desc    Update a pet
// @route   PUT /api/pets/:id
// @access  Private/Admin
const updatePet = async (req, res) => {
  const { name, breed, age, price, images, category, gender, location, description, status } = req.body;

  const pet = await Pet.findById(req.params.id);

  if (pet) {
    pet.name = name || pet.name;
    pet.breed = breed || pet.breed;
    pet.age = age || pet.age;
    pet.price = price || pet.price;
    pet.images = images || pet.images;
    pet.category = category || pet.category;
    pet.gender = gender || pet.gender;
    pet.location = location || pet.location;
    pet.description = description || pet.description;
    pet.status = status || pet.status;

    const updatedPet = await pet.save();
    res.json(updatedPet);
  } else {
    res.status(404).json({ message: 'Pet not found' });
  }
};

// @desc    Delete a pet
// @route   DELETE /api/pets/:id
// @access  Private/Admin
const deletePet = async (req, res) => {
  const pet = await Pet.findById(req.params.id);

  if (pet) {
    await Pet.deleteOne({ _id: pet._id });
    res.json({ message: 'Pet removed' });
  } else {
    res.status(404).json({ message: 'Pet not found' });
  }
};

export { getPets, getPetById, createPet, updatePet, deletePet };
