// BlogPost.js
import React, { useState } from 'react';
import '../styles.css';
import { useParams } from 'react-router-dom';
import blogData from '../data/blogData';
import CommentSection from './CommentSection';

function BlogPost() {
  const { id } = useParams();
  const post = blogData.find((post) => post.id === parseInt(id, 10));

  // Initialize the comments array
  const [comments, setComments] = useState([]);

  if (!post) {
    return <div>Post not found.</div>;
  }

  return (
    <div className="blog-post">
      <h2>{post.title}</h2>
      <p>Published on {post.date}</p>
      <div>{post.content}</div>

      {/* Comment section */}
      <CommentSection comments={comments} setComments={setComments} />
    </div>
  );
}

export default BlogPost;
