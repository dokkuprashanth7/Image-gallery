import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const ImageDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const res = await api.get(`/photos/${id}`);
        setImage(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchImage();
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem' }}>Loading image details...</div>;
  if (!image) return <div style={{ textAlign: 'center', padding: '5rem' }}>Image not found.</div>;

  return (
    <div className="details-container">
      <button 
        onClick={() => navigate(-1)}
        className="btn-primary"
        style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}
      >
        ← Back to Gallery
      </button>

      <div className="details-grid">
        <div className="details-image-wrapper">
          <img 
            src={image.urls.full} 
            alt={image.alt_description} 
          />
        </div>

        <div className="details-info">
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', lineHeight: 1.2 }}>
              {image.description || 'Untitled Masterpiece'}
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
              Captured by <span style={{ color: 'var(--text)', fontWeight: 600 }}>{image.user.name}</span>
            </p>
            <p style={{ color: 'var(--primary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
              @{image.user.username}
            </p>
          </div>

          <div className="stats-card">
            <h3 style={{ marginBottom: '1.5rem' }}>Image Insights</h3>
            <div className="stats-item">
              <span>Likes</span>
              <strong>{image.likes.toLocaleString()}</strong>
            </div>
            <div className="stats-item">
              <span>Views</span>
              <strong>{(image.views || 0).toLocaleString()}</strong>
            </div>
            <div className="stats-item">
              <span>Downloads</span>
              <strong>{(image.downloads || 0).toLocaleString()}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default ImageDetails;

