import React, { useState } from 'react';
import './PostComposer.css';

// 1 . Defining the platform constraints....
const constraints = {
    twitter: {name: 'Twitter' , limit: 280},
    linkedin: {name: 'LinkedIn', limit: 3000},
    instagram: {name: 'Instagram', limit: 2200},
};


export  default function PostComposer(){
    // state to hold the post (text content)
    const [post , setPost] = useState('');

    // now we have to define a state to hold which platforms are currently selected (can set any to default like twitter)
    const [selectedPlatforms , setSelectedPlatforms] = usestate({
        twitter: true,
        linnkedin: false,
        instagram: false,
    });

    // Handels text input changes 
    // here we are writting the code to check the text input changes and monitor the character limit for each platform
    const handleTextChange = (e) => {
        setText(e.target.value);
    };


    //Handle checkbx toggles
    const handlePlatformToggle = (platformKey) => {
        setSelectedPlatforms(prev=>({
            ...prev,
            [platformKey]: !prev[platformKey],
        }));
    };

    // Check if the overall post is valid (no limits exceeded, at least 1 char, at least 1 platform)
  const hasSelectedPlatforms = Object.values(selectedPlatforms).some(val => val === true);
  const isValid = hasSelectedPlatforms && text.length > 0 && Object.entries(selectedPlatforms).every(([key, isSelected]) => {
    if (!isSelected) return true;
    return text.length <= PLATFORMS[key].limit;
  });

  return (
    <div className="composer-container">
      <h2>Create Post</h2>

      {/* Platform Selection */}
      <div className="platform-selector">
        <p className="section-label">Select Platforms:</p>
        <div className="checkbox-group">
          {Object.entries(PLATFORMS).map(([key, data]) => (
            <label key={key} className="checkbox-label">
              <input
                type="checkbox"
                checked={selectedPlatforms[key]}
                onChange={() => handlePlatformToggle(key)}
              />
              {data.name}
            </label>
          ))}
        </div>
      </div>

      {/* Text Area */}
      <div className="input-area">
        <textarea
          placeholder="What do you want to share?"
          value={text}
          onChange={handleTextChange}
          rows="6"
        />
      </div>

      {/* Real-time Validation Feedback */}
      <div className="validation-feedback">
        {!hasSelectedPlatforms && (
          <p className="error-text">Please select at least one platform.</p>
        )}
        
        {Object.entries(selectedPlatforms).map(([key, isSelected]) => {
          if (!isSelected) return null;
          
          const limit = PLATFORMS[key].limit;
          const currentLength = text.length;
          const remaining = limit - currentLength;
          const isOverLimit = remaining < 0;

          return (
            <div key={key} className={`feedback-item ${isOverLimit ? 'invalid' : 'valid'}`}>
              <span className="platform-name">{PLATFORMS[key].name}: </span>
              <span className="char-count">
                {currentLength} / {limit} characters
              </span>
              {isOverLimit && <span className="warning-icon"> ⚠️ Exceeds limit by {Math.abs(remaining)} chars</span>}
            </div>
          );
        })}
      </div>

      {/* Submit Button */}
      <button 
        className="submit-btn" 
        disabled={!isValid}
        onClick={() => alert('Post scheduled successfully!')}
      >
        Schedule Post
      </button>
    </div>
  );
}