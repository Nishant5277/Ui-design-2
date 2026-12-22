import React, { useState } from 'react';
import {
  ArrowLeft,
  Settings,
  SubjectIcon,
  SessionIcon,
  Play,
  ThemeTriggerButton,
} from './Icons';
import { formatGoalPadHM, formatMinutesToHM } from '../data/initialData';

const SHADE_COLORS = {
  light: 'var(--bar-light)',
  medium: 'var(--bar-medium)',
  dark: 'var(--bar-dark)',
  none: 'transparent',
};

export default function SubjectDetailView({
  subject,
  bgHex,
  onOpenThemeModal,
  onBack,
  onOpenSettings,
  onStartSubjectSession,
}) {
  const [selectedDay, setSelectedDay] = useState(null);

  const avgWeekMinutes = Math.round(subject.weekMinutes / 7);

  return (
    <>
      <header className="top-bar">
        <button
          type="button"
          className="icon-circle-btn"
          onClick={onBack}
          aria-label="Back to Home"
        >
          <ArrowLeft size={18} strokeWidth={2} />
        </button>

        <h1 className="top-bar-title">{subject.name} Details</h1>

        <div className="top-bar-right">
          <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} />
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onOpenSettings}
            aria-label={`Edit ${subject.name} settings`}
          >
            <Settings size={18} strokeWidth={1.9} />
          </button>
        </div>
      </header>

      <main className="screen-scroll">
        {/* Subject Hero Card */}
        <section className="card subject-hero-card">
          <div className="subject-hero-head">
            <div>
              <div className="subject-kicker">SUBJECT</div>
              <h2 className="subject-hero-name">{subject.name}</h2>
              <p className="subject-hero-sub">{subject.subtitle}</p>
            </div>

            <div className="subject-blue-badge">
              <SubjectIcon icon={subject.icon} size={23} />
            </div>
          </div>

          <div className="subject-metrics-grid">
            <div className="metric-inset-box">
              <div className="metric-inset-kicker">TODAY&apos;S FOCUS</div>
              <div className="metric-inset-val">{formatMinutesToHM(subject.todayMinutes)}</div>
              <div className="metric-inset-sub">Goal: {formatGoalPadHM(subject.goalMinutes)}</div>
            </div>

            <div className="metric-inset-box">
              <div className="metric-inset-kicker">THIS WEEK</div>
              <div className="metric-inset-val">{formatMinutesToHM(subject.weekMinutes)}</div>
              <div className="metric-inset-sub">Avg: {formatMinutesToHM(avgWeekMinutes)}/day</div>
            </div>
          </div>
        </section>

        {/* Weekly Performance Chart */}
        <section className="card weekly-card" aria-label="Weekly Performance">
          <div className="weekly-head">
            <span className="weekly-title">Weekly Performance</span>
            <span className="weekly-range">Last 7 Days</span>
          </div>

          <div className="weekly-bars-grid">
            {subject.weeklyBars.map((bar) => {
              const fillRatio = bar.minutes > 0 ? Math.min(1, bar.minutes / Math.max(bar.cap, 1)) : 0;
              const fillHeightPx = Math.round(bar.cap * fillRatio * 0.92);
              const isSelected = selectedDay === bar.day;
              return (
                <button
                  key={bar.day}
                  type="button"
                  className="day-bar-col"
                  onClick={() => setSelectedDay(isSelected ? null : bar.day)}
                  aria-label={`${bar.day}: ${bar.minutes} minutes`}
                >
                  {isSelected && (
                    <span className="bar-tooltip">
                      {bar.minutes > 0 ? formatMinutesToHM(bar.minutes) : 'Rest'}
                    </span>
                  )}

                  <div className="day-bar-track">
                    <div className="day-bar-bg" style={{ height: `${bar.cap}px` }}>
                      {bar.minutes > 0 && (
                        <div
                          className="day-bar-fill"
                          style={{
                            height: `${fillHeightPx}px`,
                            backgroundColor: SHADE_COLORS[bar.shade] || SHADE_COLORS.medium,
                          }}
                        />
                      )}
                    </div>
                  </div>

                  <span className={`day-label ${bar.isToday ? 'today' : ''}`}>{bar.day}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Today's Sessions */}
        <section aria-label="Today's Sessions">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
              padding: '0 2px',
            }}
          >
            <h3 className="sessions-heading" style={{ marginBottom: 0 }}>
              Today&apos;s Sessions
            </h3>
            <button
              type="button"
              onClick={() => onStartSubjectSession(subject.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 12.5,
                fontWeight: 700,
                color: 'var(--ink-primary)',
                background: 'var(--bg-tile)',
                padding: '6px 11px',
                borderRadius: 9999,
              }}
            >
              <Play size={11} fill="currentColor" />
              <span>Focus Now</span>
            </button>
          </div>

          <div className="sessions-list">
            {subject.sessions.map((sess) => (
              <button
                key={sess.id}
                type="button"
                className="card session-item-card"
                onClick={() => onStartSubjectSession(subject.id)}
              >
                <div className="session-item-left">
                  <div className="session-icon-circle">
                    <SessionIcon icon={sess.icon} size={17} />
                  </div>
                  <div>
                    <div className="session-item-title">{sess.title}</div>
                    <div className="session-item-meta">
                      {sess.time} • {sess.mode}
                    </div>
                  </div>
                </div>
                <span className="session-item-dur">{sess.durationMin} min</span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
