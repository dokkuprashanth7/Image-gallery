import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ImageCard from '../components/ImageCard';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchImages = async () => {
      setLoading(true);
      try {
        const response = await api.get('/photos', {
          params: { per_page: 28 }
        });
        setImages(response.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching images:', err);
        if (err.response?.status === 403) {
          setError("Rate limit exceeded. Please try again in an hour.");
        } else {
          setError("Could not connect to the gallery. Check your API key.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-muted)' }}>
      <div className="loader"></div>
      <p>Fetching beautiful images...</p>
    </div>
  );

  if (error) return (
    <div style={{ textAlign: 'center', padding: '5rem', color: '#ff4444' }}>
      <h3>Oops!</h3>
      <p>{error}</p>
    </div>
  );

  return (
    <div className="grid">
      {images.map((image) => (
        <ImageCard key={image.id} image={image} />
      ))}
    </div>
  );
};


export default Gallery;