import React, { useState } from "react";
import { Link } from 'react-router-dom';
import './LoginScreen.css';
import LoginPopup from './LoginPopup';
import SignupPopup from './SignupPopup';

const LoginScreen = () => {
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [showSignupPopup, setShowSignupPopup] = useState(false);

  const handleLogin = () => {
    setShowLoginPopup(true);
  };

  const handleSignup = () => {
    setShowSignupPopup(true);
  };

  const handleCloseLoginPopup = () => {
    setShowLoginPopup(false);
  };

  const handleCloseSignupPopup = () => {
    setShowSignupPopup(false);
  };

  return (
    <div className="login-screen parrot-bg">
      <h1>HYDROSENSE</h1>
      <p>Helping your farming become easier.</p>
      <div className="buttons-container">
        <button onClick={handleLogin} className="login-btn">
          Login
        </button>
        <button onClick={handleSignup} className="signup-btn">
          Sign Up
        </button>
      </div>

      {/* Login Popup */}
      {showLoginPopup && (
        <LoginPopup onClose={handleCloseLoginPopup} />
      )}

      {/* Signup Popup */}
      {showSignupPopup && (
        <SignupPopup onClose={handleCloseSignupPopup} />
      )}

      {/* Use Link component to navigate to the home screen */}
      <Link to="/home" className="start-using-btn">
        Start Using <span>&rarr;</span>
      </Link>
    </div>
  );
};

export default LoginScreen;
