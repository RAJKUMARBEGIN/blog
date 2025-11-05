const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
    maxlength: 280,
    trim: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
    required: true
  }
}, {
  timestamps: true
});

// Update post's comment count when comment is saved
commentSchema.post('save', async function() {
  const Post = mongoose.model('Post');
  const commentCount = await mongoose.model('Comment').countDocuments({ post: this.post });
  await Post.findByIdAndUpdate(this.post, { commentsCount: commentCount });
});

// Update post's comment count when comment is deleted
commentSchema.post('remove', async function() {
  const Post = mongoose.model('Post');
  const commentCount = await mongoose.model('Comment').countDocuments({ post: this.post });
  await Post.findByIdAndUpdate(this.post, { commentsCount: commentCount });
});

module.exports = mongoose.model('Comment', commentSchema);