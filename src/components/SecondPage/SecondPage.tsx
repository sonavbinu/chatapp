import React from 'react';
import './SecondPage.scss';
import { useNavigate } from 'react-router-dom';

const SecondPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="welcome-page">
      <h1>Welcome again!!!</h1>
      <p>Let's help you to sign in...</p>
      <div className="welcome-input">
        <input type="text" placeholder="Enter your username" />
        <input type="password" placeholder="Enter your password" />
        <div>
          <button onClick={() => navigate('/third-page')}>Sign in</button>
        </div>
      </div>
    </div>
  );
};

export default SecondPage;
