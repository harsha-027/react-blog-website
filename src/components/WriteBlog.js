import React, { useState } from 'react';
import '../styles.css';

function WriteBlog() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handlePostBlog = () => {

    console.log('Title:', title);
    console.log('Content:', content);

    
    setTitle('');
    setContent('');

    window.alert('Blog Posted');
  };

  return (
    <div className="write-blog-container">
      <h2>Write a Blog Post</h2>
      <div className="input-container">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="input-container">
        <textarea
          placeholder="Write your blog post here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>
      <div className="button-container">
        <button className="post-button" onClick={handlePostBlog}>
          Post Blog!
        </button>
      </div>
    </div>
  );
}

export default WriteBlog;
