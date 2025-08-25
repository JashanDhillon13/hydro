import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate hook
import './HomeScreen.css';
import AddCropsPopup from "./AddCropsPopup"; // Import AddCropsPopup component

const HomeScreen = () => {
  const navigate = useNavigate(); // Initialize useNavigate hook
  const [showAddCropsPopup, setShowAddCropsPopup] = useState(false);
  const [crops, setCrops] = useState([]);

  const handleAddCrops = (crop) => {
    setCrops([...crops, crop]);
  };

  const handleRemoveCrop = (index) => {
    const updatedCrops = [...crops];
    updatedCrops.splice(index, 1);
    setCrops(updatedCrops);
  };

  const handleGoToLettuceField = () => {
    navigate("/lettuce-field"); // Navigate to Lettuce Field page
  };

  return (
    <div className="home-screen">
      <div className="user-circle">
        {/* Add image here */}
      </div>
      <h1>WELCOME BACK, Jashan</h1>
      
      <p>Have a look at your crops</p>
      
      {/* Permanent field with Lettuce button */}
      <div className="permanent-crop">
        <button className="crop-button" onClick={handleGoToLettuceField}>Lettuce</button> {/* Change here */}
      </div>
      
      {/* Display added crops */}
      <div className="added-crops">
        {crops.map((crop, index) => (
          <div key={index} className="crop">
            <button className="crop-button" onClick={() => handleRemoveCrop(index)}>Remove</button>
            {crop}
          </div>
        ))}
      </div>
      
      {/* Add crops + button */}
      <button onClick={() => setShowAddCropsPopup(true)} className="add-crops-btn">
        Add Crops + Field
      </button>
      
      {/* AddCropsPopup component */}
      {showAddCropsPopup && <AddCropsPopup onAddCrop={handleAddCrops} onClose={() => setShowAddCropsPopup(false)} />}
    </div>
  );
};

export default HomeScreen;
