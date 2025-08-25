import React from "react";
//import { Link } from 'react-router-dom';
import './Popup.css';

const SignupPopup = ({ onClose }) => {
  const handleSignupSubmit = () => {
    // Handle signup submit functionality
    // Once signup is successful, close the popup and navigate to the home screen
    onClose();
    // Replace '/home' with the correct path to your home screen
    window.location.href = '/home';
  };

  return (
    <div className="popup-overlay">
      <div className="popup">
        <h2>Sign Up</h2>
        <form>
          {/* Input fields for signup */}
          <input type="text" placeholder="Name" />
          <input type="text" placeholder="Age" />
          <input type="text" placeholder="Gender" />
          <input type="text" placeholder="Phone Number" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm Password" />
          <button onClick={handleSignupSubmit}>Submit</button>
        </form>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default SignupPopup;
