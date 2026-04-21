import React from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();

  const handleSuccess = (credentialResponse) => {
    console.log('Login Success:', credentialResponse);
    // In a real app, you'd decode the JWT or send it to your backend
    // For this project, we'll simulate a successful login
    onLogin({ name: 'User', email: 'user@example.com' });
    navigate('/');
  };

  const handleError = () => {
    console.log('Login Failed');
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="hero-title" style={{ fontSize: '2.5rem' }}>Join PixelView</h1>
        <p className="hero-subtitle">
          Save your favorite shots, follow top creators, and get personalized
          recommendations.
        </p>

        <div className="login-options">
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={handleError}
            useOneTap
            shape="pill"
            theme="filled_black"
          />
        </div>

        <button 
          onClick={() => {
            onLogin({ name: 'Guest Explorer', email: 'guest@pixelview.com' });
            navigate('/');
          }}
          style={{ 
            background: 'none', 
            border: 'none', 
            color: 'var(--text-muted)', 
            textDecoration: 'underline', 
            cursor: 'pointer',
            fontSize: '0.9rem',
            marginTop: '1rem'
          }}
        >
          Or continue as Guest (Demo)
        </button>

        <p className="login-footer">
          By signing up, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default Login;
