import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import CategoryBox from './CategoryBox';
import '../styles.css';

function Category() {
  const categories = [
    'Technology',
    'Travel',
    'Health and Wellness',
    'Lifestyle',
    'Food and Cooking',
    'Business and Finance',
    'Parenting',
    'Entertainment',
    'Science',
    'Sports'
  ];

  return (
    <div className="category-container">
      <h2>Categories</h2>
      <div className="category-grid">
        {categories.map((category, index) => (
          <Link key={index} to={`/topics/${category.toLowerCase().replace(/ /g, '')}`}>
            <CategoryBox
              category={category}
              imageUrl={`${category.toLowerCase().replace(/ /g, '')}.png`}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Category;
