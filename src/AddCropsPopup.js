import React, { useState } from "react";
import './AddCropsPopup.css';

const AddCropsPopup = ({ onAddCrop, onClose }) => {
  const [crop, setCrop] = useState('');

  const handleSubmit = () => {
    if (crop.trim() !== '') {
      onAddCrop(crop.trim());
      setCrop('');
    }
  };

  return (
    <div className="add-crops-popup">
      <h2>Add Crop</h2>
      <input 
        type="text" 
        placeholder="Enter crop name" 
        value={crop} 
        onChange={(e) => setCrop(e.target.value)} 
      />
      <div>
        <button onClick={handleSubmit}>Submit</button>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default AddCropsPopup;
