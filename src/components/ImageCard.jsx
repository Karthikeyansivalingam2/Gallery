import React from 'react';
import './ImageCard.css';

const ImageCard = ({ image }) => {
  return (
    <div className="image-card">
      <img src={image.url} alt={image.title} className="image-card-img" />
      <div className="image-card-content">
        <h3 className="image-card-title">{image.title}</h3>
        <p className="image-card-description">{image.description}</p>
      </div>
    </div>
  );
};

export default ImageCard;
