import React from 'react';
import '../styles.css';

function Tags({ tags = [] }) {
 
  const trendingNowTags = ['React', 'JavaScript', 'Web Development', 'UI/UX'];
  const popularTags = ['Node.js', 'Python', 'Data Science', 'Frontend', 'Backend'];
  const moreTags = [
    'Web Development',
    'Design',
    'Programming',
    'Travel',
    'Health',
    'Fitness',
    'Cooking',
    'Business',
    'Finance',
    'Parenting',
    'Movies',
    'Music',
    'Space',
    'Football',
    'Basketball',
    'Cycling',
    'Cricket',
    'Chess',
    'Yoga',
    'Blockchain',
    'Quantum Computing'
  ];


  return (
    <div className="tags-container">
      <h2>Tags</h2>
      <div className="tag-section">
        <div className="trending-now">
          <h3>Trending Now</h3>
          <div className="tag-list">
            {trendingNowTags.map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="popular-tags">
          <h3>Popular Tags</h3>
          <div className="tag-list">
            {popularTags.map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="more-tags">
        <h3>More Tags</h3>
        <div className="tag-list">
          {moreTags.map((tag, index) => (
            <span key={index} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Tags;
