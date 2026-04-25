import jwt from 'jsonwebtoken';

const generateToken = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });

  // Set JWT as HTTP-Only cookie (Not required if using Bearer token, but good practice. We'll stick to Bearer for simplicity unless needed)
  // For MERN stacks, often Bearer token in header is easier for mobile/cross-origin.
  // I will just return the token to the client.
  return token;
};

export default generateToken;
