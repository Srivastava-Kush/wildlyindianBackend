import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/userModel.js';
import Pet from './models/petModel.js';
import Story from './models/storyModel.js';
import connectDB from './config/db.js';

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Pet.deleteMany();
    await Story.deleteMany();

    const createdUsers = await User.create([
      {
        name: 'Admin User',
        email: 'admin@wildlyindian.com',
        password: await bcrypt.hash('123456', 10),
        isAdmin: true,
      },
      {
        name: 'Regular User',
        email: 'user@example.com',
        password: await bcrypt.hash('123456', 10),
        isAdmin: false,
      },
    ]);

    const adminUser = createdUsers[0]._id;

    await Pet.create([
      { name: 'Max', breed: 'Golden Retriever', age: '2 Months', price: 15000, images: ['https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=600'], category: 'Dog', gender: 'Male', location: 'Mumbai', description: 'Max is a playful and affectionate Golden Retriever puppy.', status: 'Available' },
      { name: 'Luna', breed: 'Persian Cat', age: '1 Year', price: 8000, images: ['https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600'], category: 'Cat', gender: 'Female', location: 'Delhi', description: 'Luna is a beautiful Persian cat looking for a quiet home.', status: 'Available' },
      { name: 'Charlie', breed: 'Beagle', age: '3 Months', price: 12000, images: ['https://images.unsplash.com/photo-1537151608804-ea2f14115164?auto=format&fit=crop&q=80&w=600'], category: 'Dog', gender: 'Male', location: 'Bangalore', description: 'Charlie is full of energy and loves to explore.', status: 'Available' },
    ]);

    await Story.create([
      {
        title: "From the Streets to the Sofa: Buddy's Journey",
        animalName: 'Buddy',
        description: "Buddy was found wandering near a busy highway. Today, he's a certified therapy dog bringing joy to local hospitals.",
        image: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=600"
      },
      {
        title: "Finding Hope: A Feline Tale",
        animalName: 'Hope',
        description: "When Hope was brought to the shelter, she was timid and scared. With patience and love, she blossomed into the most affectionate cat.",
        image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&q=80&w=600"
      }
    ]);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    await Pet.deleteMany();
    await Story.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
