const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
    maxlength: 280, // Twitter-like character limit
    trim: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  likesCount: {
    type: Number,
    default: 0
  },
  commentsCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Update user's post count when post is saved
postSchema.post('save', async function() {
  const User = mongoose.model('User');
  const postCount = await mongoose.model('Post').countDocuments({ author: this.author });
  await User.findByIdAndUpdate(this.author, { postsCount: postCount });
});

// Update user's post count when post is deleted
postSchema.post('remove', async function() {
  const User = mongoose.model('User');
  const postCount = await mongoose.model('Post').countDocuments({ author: this.author });
  await User.findByIdAndUpdate(this.author, { postsCount: postCount });
});

module.exports = mongoose.model('Post', postSchema);