import mongoose from 'mongoose';

const communityPostSchema = mongoose.Schema(
  {
    authorName: { type: String, required: true },
    content: { type: String, required: true },
    image: { type: String },
    topic: { type: String, default: 'General' },
    likes: { type: Number, default: 0 },
    comments: [
      {
        userName: { type: String, required: true },
        text: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

const CommunityPost = mongoose.model('CommunityPost', communityPostSchema);

export default CommunityPost;
