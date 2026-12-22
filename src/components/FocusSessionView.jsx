import React, { useEffect, useState } from 'react';
import {
  X,
  Bell,
  BellOff,
  CloudRain,
  Wind,
  Zap,
  VolumeX,
  XCircle,
  Pause,
  Play,
  CheckCircle2,
  ThemeTriggerButton,
} from './Icons';
import { FOCUS_QUOTES, formatTimerSeconds } from '../data/initialData';
import { ambientAudio } from '../utils/ambientAudio';

const AMBIENT_OPTIONS = [
  { id: 'rain', label: 'Rain', Icon: CloudRain },
  { id: 'wind', label: 'Wind', Icon: Wind },
  { id: 'white', label: 'White', Icon: Zap },
  { id: 'mute', label: 'Mute', Icon: VolumeX },
];

const MODES = [
  { id: 'pomodoro', label: 'POMODORO MODE', seconds: 25 * 60 - 1, totalSeconds: 25 * 60 },
  { id: 'deep', label: 'DEEP WORK', seconds: 45 * 60, totalSeconds: 45 * 60 },
  { id: 'stopwatch', label: 'STOPWATCH MODE', seconds: 0, totalSeconds: 60 * 60 },
];

export default function FocusSessionView({
  subjects,
  activeSubjectId,
  bgHex,
  onOpenThemeModal,
  onChangeSubjectId,
  onClose,
  onCompleteSession,
  onNotify,
}) {
  const [modeId, setModeId] = useState('pomodoro');
  const [seconds, setSeconds] = useState(24 * 60 + 59); // 24:59 matching screenshot
  const [elapsedSeconds, setElapsedSeconds] = useState(1);
  const [isRunning, setIsRunning] = useState(true);
  const [soundMode, setSoundMode] = useState('rain');
  const [bellMuted, setBellMuted] = useState(true);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [showPicker, setShowPicker] = useState(false);

  const currentSubject = subjects.find((s) => s.id === activeSubjectId) || subjects[0];
  const currentMode = MODES.find((m) => m.id === modeId) || MODES[0];

  // Sync Web Audio ambient sound
  useEffect(() => {
    ambientAudio.play(soundMode);
    return () => {
      ambientAudio.stop();
    };
  }, [soundMode]);

  // Countdown / Stopwatch interval
  useEffect(() => {
    if (!isRunning) return undefined;
    const timer = setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      setSeconds((prev) => {
        if (modeId === 'stopwatch') {
          return prev + 1;
        }
        if (prev <= 1) {
          setIsRunning(false);
          if (!bellMuted) ambientAudio.playChime();
          onNotify('Focus block complete! Tap ✓ to save session.');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning, modeId, bellMuted, onNotify]);

  const handleSelectMode = (nextModeId) => {
    const found = MODES.find((m) => m.id === nextModeId);
    if (!found) return;
    setModeId(nextModeId);
    setSeconds(nextModeId === 'pomodoro' ? 25 * 60 - 1 : found.seconds);
    setElapsedSeconds(nextModeId === 'pomodoro' ? 1 : 0);
    setIsRunning(true);
    setShowPicker(false);
  };

  const handleSoundSelect = (id) => {
    setSoundMode(id);
    if (id === 'mute') {
      onNotify('Ambient sound muted');
    } else {
      const label = id.charAt(0).toUpperCase() + id.slice(1);
      onNotify(`${label} ambient sound active`);
    }
  };

  const handleToggleBell = () => {
    const nextMuted = !bellMuted;
    setBellMuted(nextMuted);
    if (!nextMuted) {
      ambientAudio.playChime();
      onNotify('Session end chime enabled');
    } else {
      onNotify('Session notifications silenced');
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(modeId === 'stopwatch' ? 0 : currentMode.totalSeconds);
    setElapsedSeconds(0);
    onNotify('Timer reset');
  };

  const handleFinish = () => {
    ambientAudio.stop();
    if (!bellMuted) ambientAudio.playChime();
    const loggedMinutes =
      elapsedSeconds >= 60 ? Math.round(elapsedSeconds / 60) : modeId === 'pomodoro' ? 25 : 15;
    onCompleteSession({
      subjectId: currentSubject.id,
      durationMin: loggedMinutes,
      modeLabel: modeId === 'stopwatch' ? 'Stopwatch Mode' : 'Pomodoro Mode',
    });
  };

  const handleExit = () => {
    ambientAudio.stop();
    onClose();
  };

  // Ring geometry
  const size = 250;
  const strokeWidth = 6.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // Match the visual arc (~97% filled at 24:59, depleting smoothly as time passes)
  let progressRatio = 0.975;
  if (modeId === 'stopwatch') {
    progressRatio = ((seconds % 3600) / 3600) || 0.03;
  } else {
    const raw = seconds / currentMode.totalSeconds;
    progressRatio = Math.max(0.02, Math.min(0.975, raw * 0.975));
  }
  const dashOffset = circumference * (1 - progressRatio);

  const statusText =
    soundMode === 'mute'
      ? 'Muted'
      : `${soundMode.charAt(0).toUpperCase() + soundMode.slice(1)} • Active`;

  return (
    <div className="focus-session-wrap">
      {/* Top Row */}
      <div className="focus-top-row">
        <button
          type="button"
          className="icon-circle-btn"
          onClick={handleExit}
          aria-label="Close focus session"
        >
          <X size={18} strokeWidth={2.1} />
        </button>

        <button
          type="button"
          className="session-pill-btn"
          onClick={() => setShowPicker((v) => !v)}
          title="Tap to change subject or timer mode"
        >
          <span className="session-pill-dot" aria-hidden="true" />
          <span>{currentSubject.name} Study Session</span>
        </button>

        <div className="top-bar-right">
          <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} />
          <button
            type="button"
            className="icon-circle-btn"
            onClick={handleToggleBell}
            aria-label={bellMuted ? 'Unmute timer chime' : 'Mute timer chime'}
          >
            {bellMuted ? <BellOff size={17} strokeWidth={2} /> : <Bell size={17} strokeWidth={2} />}
          </button>
        </div>
      </div>

      {/* Circular Countdown Timer */}
      <div className="timer-stage">
        <div className="timer-dial">
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="var(--track-ring)"
              strokeWidth={strokeWidth}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="var(--ink-charcoal)"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              transform={`rotate(-82 ${size / 2} ${size / 2})`}
              style={{ transition: 'stroke-dashoffset 0.5s linear' }}
            />
          </svg>

          <div className="timer-center-text">
            <div className="timer-digits">{formatTimerSeconds(seconds)}</div>
            <div className="timer-mode-label">{currentMode.label}</div>
          </div>
        </div>
      </div>

      {/* Ambient Sound Card */}
      <section className="card ambient-card" aria-label="Ambient Sound">
        <div className="ambient-header">
          <span className="ambient-title">Ambient Sound</span>
          <span className="ambient-status">{statusText}</span>
        </div>

        <div className="ambient-grid">
          {AMBIENT_OPTIONS.map(({ id, label, Icon }) => {
            const isActive = soundMode === id;
            return (
              <button
                key={id}
                type="button"
                className={`ambient-tile ${isActive ? 'active' : ''}`}
                onClick={() => handleSoundSelect(id)}
                aria-pressed={isActive}
              >
                <Icon size={19} strokeWidth={isActive ? 2.1 : 1.75} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Motivational Quote */}
      <p
        className="focus-quote"
        onClick={() => setQuoteIdx((i) => (i + 1) % FOCUS_QUOTES.length)}
        title="Tap for another quote"
        style={{ cursor: 'pointer' }}
      >
        {FOCUS_QUOTES[quoteIdx]}
      </p>

      {/* Bottom Controls */}
      <div className="focus-controls-row">
        <button
          type="button"
          className="ctrl-secondary-btn"
          onClick={handleReset}
          aria-label="Reset timer"
          title="Reset timer"
        >
          <XCircle size={22} strokeWidth={1.9} />
        </button>

        <button
          type="button"
          className="ctrl-primary-btn"
          onClick={() => setIsRunning((r) => !r)}
          aria-label={isRunning ? 'Pause session' : 'Resume session'}
        >
          {isRunning ? (
            <Pause size={26} strokeWidth={2.2} />
          ) : (
            <Play size={26} strokeWidth={2.2} style={{ marginLeft: 3 }} />
          )}
        </button>

        <button
          type="button"
          className="ctrl-secondary-btn"
          onClick={handleFinish}
          aria-label="Complete and log session"
          title="Complete & log session"
        >
          <CheckCircle2 size={22} strokeWidth={1.9} />
        </button>
      </div>

      {/* Subject & Mode Picker Sheet */}
      {showPicker && (
        <div className="modal-backdrop" onClick={() => setShowPicker(false)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-handle" />
            <div className="modal-head">
              <h2 className="modal-title">Session Settings</h2>
              <button
                type="button"
                className="icon-circle-btn"
                onClick={() => setShowPicker(false)}
                aria-label="Close"
              >
                <X size={17} />
              </button>
            </div>

            <div className="form-field">
              <span className="form-label">SUBJECT</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {subjects.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      onChangeSubjectId(s.id);
                      setShowPicker(false);
                    }}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 12,
                      fontSize: 13,
                      fontWeight: 700,
                      background: s.id === currentSubject.id ? 'var(--ink-charcoal)' : 'var(--bg-tile)',
                      color: s.id === currentSubject.id ? 'var(--ink-on-charcoal)' : 'var(--ink-primary)',
                    }}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-field" style={{ marginTop: 14 }}>
              <span className="form-label">TIMER MODE</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectMode(m.id)}
                    style={{
                      padding: '11px 14px',
                      borderRadius: 12,
                      fontSize: 13,
                      fontWeight: 700,
                      display: 'flex',
                      justifyContent: 'space-between',
                      background: m.id === modeId ? 'var(--ink-charcoal)' : 'var(--bg-tile)',
                      color: m.id === modeId ? 'var(--ink-on-charcoal)' : 'var(--ink-primary)',
                    }}
                  >
                    <span>{m.label}</span>
                    <span>
                      {m.id === 'stopwatch' ? 'Count up' : `${Math.round(m.totalSeconds / 60)} min`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
