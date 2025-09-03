// CategoryBox.js
import React from 'react';
import PropTypes from 'prop-types';
import '../styles.css';

function CategoryBox({ category, imageUrl }) {
  const backgroundImage = {
    backgroundImage: `url(${require(`../pictures/${imageUrl}`)})`,
    backgroundSize: 'cover',
  };

  return (
    <div className={`category-box ${category.toLowerCase().replace(/ /g, '')}-box`} style={backgroundImage}>
      <p className="category-name">{category}</p>
    </div>
  );
}

CategoryBox.propTypes = {
  category: PropTypes.string.isRequired,
  imageUrl: PropTypes.string.isRequired,
};

export default CategoryBox;
