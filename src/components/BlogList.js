import React from 'react';
import { Link } from 'react-router-dom';
import '../styles.css'; // Import your CSS file
import blogData from '../data/blogData';

function BlogList() {
  return (
    <div className="blog-list">
      <h2 className="blog-list-title">Recent Blog Posts</h2>
      {blogData.map((post) => (
        <div key={post.id} className="blog-post">
          <h3 className="blog-post-title">
            <Link to={`/post/${post.id}`}>{post.title}</Link>
          </h3>
          <p className="blog-post-date">Published on {post.date}</p>
          <div className="blog-post-tags">
            {post.tags.map((tag) => (
              <span key={tag} className="blog-post-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default BlogList;
