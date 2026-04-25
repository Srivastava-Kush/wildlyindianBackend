import mongoose from 'mongoose';

const petSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    breed: { type: String, required: true },
    age: { type: String, required: true }, // e.g., '2 Months', '1 Year'
    price: { type: Number, required: true },
    description: { type: String, required: true },
    images: [{ type: String }],
    status: { type: String, enum: ['Available', 'Adopted', 'Sold'], default: 'Available' },
    category: { type: String, enum: ['Dog', 'Cat', 'Mouse', 'Rabbit', 'Bird', 'Snake', 'Fish', 'Exotic'], required: true },
    gender: { type: String, enum: ['Male', 'Female'], required: true },
    location: { type: String, required: true },
  },
  { timestamps: true }
);

const Pet = mongoose.model('Pet', petSchema);

export default Pet;
