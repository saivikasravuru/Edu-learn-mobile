import React, { useState, useEffect, useRef } from 'react';
import BottomNav from '../components/BottomNav';
import './Focus.css';

export default function Focus() {
  const FOCUS_TIME = 25 * 60;
  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            setSessions(s => s + 1);
            clearInterval(intervalRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const toggle = () => setIsRunning(r => !r);
  const reset = () => {
    setIsRunning(false);
    setTimeLeft(FOCUS_TIME);
  };

  const mins = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const secs = String(timeLeft % 60).padStart(2, '0');
  const progress = ((FOCUS_TIME - timeLeft) / FOCUS_TIME) * 100;
  const circumference = 2 * Math.PI * 110;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="focus-page">
      <div className="focus-header">
        <h1>Focus Mode</h1>
        <p>Stay focused for 25 minutes</p>
      </div>

      <div className="timer-section">
        <div className="timer-ring-container">
          <svg viewBox="0 0 240 240" className="timer-svg">
            <circle cx="120" cy="120" r="110" className="ring-bg" />
            <circle
              cx="120" cy="120" r="110"
              className="ring-progress"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ stroke: isRunning ? '#6c63ff' : timeLeft === 0 ? '#22c55e' : '#6c63ff' }}
            />
          </svg>
          <div className="timer-display">
            <span className="timer-time">{mins}:{secs}</span>
            <span className="timer-label">{isRunning ? 'Focusing...' : timeLeft === FOCUS_TIME ? 'Ready' : timeLeft === 0 ? 'Done! 🎉' : 'Paused'}</span>
          </div>
        </div>
      </div>

      <div className="timer-controls">
        <button className="ctrl-btn reset-btn" onClick={reset}>↺ Reset</button>
        <button className={`ctrl-btn main-btn ${isRunning ? 'pause' : 'play'}`} onClick={toggle}>
          {isRunning ? '⏸ Pause' : '▶ Start'}
        </button>
      </div>

      <div className="sessions-section">
        <div className="sessions-card">
          <span className="sessions-count">{sessions}</span>
          <span className="sessions-label">Sessions Completed Today</span>
        </div>
        <div className="sessions-tip">
          <span>💡</span>
          <p>After 4 sessions, take a 15-minute break!</p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
