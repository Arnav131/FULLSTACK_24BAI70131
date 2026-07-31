import { useState } from 'react';
import './PostComposer.css';

const PLATFORMS = {
  twitter: { name: 'Twitter', limit: 280, tone: '#1da1f2' },
  linkedin: { name: 'LinkedIn', limit: 3000, tone: '#3b82f6' },
  instagram: { name: 'Instagram', limit: 2200, tone: '#f472b6' },
};

export default function PostComposer() {
  const [text, setText] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState({
    twitter: true,
    linkedin: false,
    instagram: false,
  });

  const handleTextChange = (e) => {
    setText(e.target.value);
  };

  const handlePlatformToggle = (platformKey) => {
    setSelectedPlatforms((prev) => ({
      ...prev,
      [platformKey]: !prev[platformKey],
    }));
  };

  const hasSelectedPlatforms = Object.values(selectedPlatforms).some(Boolean);
  const selectedCount = Object.values(selectedPlatforms).filter(Boolean).length;

  const isValid =
    hasSelectedPlatforms &&
    text.length > 0 &&
    Object.entries(selectedPlatforms).every(([key, isSelected]) => {
      if (!isSelected) return true;
      return text.length <= PLATFORMS[key].limit;
    });

  return (
    <div className="composer-container">
      <div className="composer-header">
        <div className="eyebrow">Dynamic Post Composer</div>
        <h2>Create Post</h2>
        <p className="subtitle">Draft once, tune character limits instantly.</p>
      </div>

      <div className="platform-selector">
        <div className="section-row">
          <p className="section-label">Platforms</p>
          <span className="selected-count">{selectedCount} selected</span>
        </div>
        <div className="toggle-group">
          {Object.entries(PLATFORMS).map(([key, data]) => (
            <label
              key={key}
              className={`toggle-label platform-${key} ${selectedPlatforms[key] ? 'active' : ''}`}
              style={{ '--platform-tone': data.tone }}
            >
              <input
                type="checkbox"
                className="hidden-checkbox"
                checked={selectedPlatforms[key]}
                onChange={() => handlePlatformToggle(key)}
              />
              <span className="platform-pill">{data.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="input-area">
        <div className="section-row">
          <p className="section-label">Draft</p>
          <span className="draft-count">{text.length} chars</span>
        </div>
        <textarea
          placeholder="What's on your mind?"
          value={text}
          onChange={handleTextChange}
          rows={7}
        />
      </div>

      <div className="validation-feedback">
        {!hasSelectedPlatforms && (
          <div className="feedback-item invalid no-platform">
            <span>Please select at least one platform.</span>
          </div>
        )}

        {Object.entries(selectedPlatforms).map(([key, isSelected]) => {
          if (!isSelected) return null;

          const limit = PLATFORMS[key].limit;
          const currentLength = text.length;
          const remaining = limit - currentLength;
          const isOverLimit = remaining < 0;
          const percentage = Math.min((currentLength / limit) * 100, 100);

          return (
            <div
              key={key}
              className={`feedback-item platform-${key} ${isOverLimit ? 'invalid' : 'valid'}`}
              style={{ '--platform-tone': PLATFORMS[key].tone }}
            >
              <div className="feedback-header">
                <span className="platform-name">{PLATFORMS[key].name}</span>
                <span className="char-count">
                  <strong className={isOverLimit ? 'over-limit-text' : ''}>{currentLength}</strong> / {limit}
                </span>
              </div>

              <div className="progress-bar-bg">
                <div
                  className={`progress-bar-fill ${isOverLimit ? 'bg-red' : percentage > 85 ? 'bg-yellow' : 'bg-green'}`}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>

              {isOverLimit && (
                <span className="warning-text">
                  Exceeds limit by {Math.abs(remaining)} chars
                </span>
              )}
            </div>
          );
        })}
      </div>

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
