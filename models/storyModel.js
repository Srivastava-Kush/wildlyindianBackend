import mongoose from 'mongoose';

const storySchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    animalName: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    submittedBy: { type: String, default: 'Anonymous' },
  },
  { timestamps: true }
);

const Story = mongoose.model('Story', storySchema);

export default Story;
