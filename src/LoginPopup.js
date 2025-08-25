import React from "react";
//import { Link } from 'react-router-dom';
import './Popup.css';

const LoginPopup = ({ onClose }) => {
  const handleLoginSubmit = () => {
    // Handle login submit functionality
    // Once login is successful, close the popup and navigate to the home screen
    onClose();
    // Replace '/home' with the correct path to your home screen
    window.location.href = '/home';
  };

  return (
    <div className="popup-overlay">
      <div className="popup">
        <h2>Login</h2>
        <form>
          {/* Input fields for login */}
          <input type="text" placeholder="Username" />
          <input type="password" placeholder="Password" />
          <button onClick={handleLoginSubmit}>Submit</button>
        </form>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default LoginPopup;
