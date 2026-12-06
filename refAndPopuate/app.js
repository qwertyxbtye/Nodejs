async function getPostWithAuthor(postId) {
  // Without .populate('author'), post.author would just be an ObjectId
  const post = await Post.findById(postId).populate('author',['firstname']);  // populate swaps ObjId with actual document

  console.log(post);
  /* Output:
  {
    _id: new ObjectId('...'),
    title: 'Hello Mongoose',
    content: 'Population makes life easier.',
    author: {
      firstname: 'Aarav',
    }
  }
  */
}