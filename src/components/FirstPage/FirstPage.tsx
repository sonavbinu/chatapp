import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FirstPage.scss';

const FirstPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="first-page-main">
      <div>
        <img src="/first-image.png" alt="" />
      </div>
      <div className="welcome-card">
        <div>
          <h1>Welcome to "HiChat"</h1>
          <p>The place where you will find friends to chat with</p>
        </div>
        <div>
          <button onClick={() => navigate('/second-page')}>Get Started</button>
        </div>
      </div>
    </div>
  );
};

export default FirstPage;
