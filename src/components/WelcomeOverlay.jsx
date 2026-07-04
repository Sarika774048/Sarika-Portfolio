import React, { useState, useRef, useCallback } from 'react';

export default function WelcomeOverlay({ onReveal }) {
  const [isRevealing, setIsRevealing] = useState(false);
  const [rippleOrigin, setRippleOrigin] = useState({ x: 50, y: 50 });
  const overlayRef = useRef(null);

  const handleClick = useCallback((e) => {
    if (isRevealing) return;

    // Calculate ripple origin as percentage of viewport
    const rect = overlayRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setRippleOrigin({ x, y });
    setIsRevealing(true);

    // After the ripple animation completes, trigger reveal
    setTimeout(() => {
      onReveal();
    }, 1800);
  }, [isRevealing, onReveal]);

  return (
    <div
      ref={overlayRef}
      className={`welcome-overlay ${isRevealing ? 'is-revealing' : ''}`}
      onClick={handleClick}
      style={{
        '--ripple-x': `${rippleOrigin.x}%`,
        '--ripple-y': `${rippleOrigin.y}%`,
      }}
    >
      {/* Multiple expanding ripple rings */}
      {isRevealing && (
        <div className="ripple-container">
          <div className="ripple-ring ripple-ring-1" style={{
            left: `${rippleOrigin.x}%`,
            top: `${rippleOrigin.y}%`,
          }} />
          <div className="ripple-ring ripple-ring-2" style={{
            left: `${rippleOrigin.x}%`,
            top: `${rippleOrigin.y}%`,
          }} />
          <div className="ripple-ring ripple-ring-3" style={{
            left: `${rippleOrigin.x}%`,
            top: `${rippleOrigin.y}%`,
          }} />
          <div className="ripple-ring ripple-ring-4" style={{
            left: `${rippleOrigin.x}%`,
            top: `${rippleOrigin.y}%`,
          }} />
        </div>
      )}

      {/* Central prompt content */}
      {!isRevealing && (
        <div className="welcome-content">
          <div className="welcome-glow-orb" />
          <span className="welcome-label merriweather-small">
            SARIKA N • ENTERPRISE PORTFOLIO
          </span>
          <h2 className="welcome-title font-davinci">
            LAUNCH DEVELOPER<br />
            <span className="welcome-title-accent">WORKSPACE</span>
          </h2>
          <div className="welcome-hint merriweather-small">
            <span className="welcome-cursor" />
            <span>Tap to initialize portfolio</span>
          </div>
        </div>
      )}

      {/* Reveal flash */}
      {isRevealing && (
        <div className="welcome-flash" />
      )}
    </div>
  );
}
