import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate from react-router-dom
import './SplashScreen.css'; 

const SplashScreen = () => {
  const navigate = useNavigate(); // Use useNavigate instead of useHistory

  useEffect(() => {
    const timer = setTimeout(() => {
      // Redirect to login screen after 3 seconds
      navigate('/login'); // Use navigate function to redirect
    }, 3000); // Change timeout duration to 3000 milliseconds (3 seconds)
    
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash-screen">
      <img src="/farmersplashscreen.png" alt="HydroSense Logo" />
      <h1>HYDROSENSE</h1>
    </div>
  );
};

export default SplashScreen;
