import React from 'react';
import { useNavigate } from 'react-router-dom';

const ImageCard = ({ image }) => {
  const navigate = useNavigate();

  return (
    <div className="image-card" onClick={() => navigate(`/image/${image.id}`)}>
      <img src={image.urls.regular} alt={image.alt_description} />
      <div className="image-overlay">
        <p className="author-name">by {image.user.name}</p>
      </div>
    </div>
  );
};

export default ImageCard;

