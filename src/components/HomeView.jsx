import React from 'react';
import { Zap, Pencil, Info, Play, SubjectIcon, ThemeTriggerButton } from './Icons';
import { formatMinutesToHM } from '../data/initialData';

export default function HomeView({
  subjects,
  profile,
  focusTip,
  bgHex,
  onCycleTip,
  onOpenProfile,
  onOpenManageSubjects,
  onOpenThemeModal,
  onSelectSubject,
  onStartFocus,
}) {
  const totalTodayMinutes = subjects.reduce((sum, s) => sum + s.todayMinutes, 0);
  const goalMinutes = profile.dailyGoalMinutes || 360;
  const pct = Math.min(100, Math.floor((totalTodayMinutes / goalMinutes) * 100));

  // SVG progress ring metrics
  const size = 78;
  const strokeWidth = 6.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - pct / 100);

  return (
    <>
      <header className="top-bar">
        <div className="home-brand">
          <span className="brand-badge" aria-hidden="true">
            <Zap size={15} fill="currentColor" strokeWidth={2} />
          </span>
          <span className="brand-name">Regain</span>
        </div>

        <div className="home-date-wrap">
          <span className="home-date-kicker">TODAY</span>
          <span className="home-date-value">Thu, Oct 24</span>
        </div>

        <div className="top-bar-right">
          <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} />
          <button
            type="button"
            className="header-avatar-btn"
            onClick={onOpenProfile}
            aria-label="Open Your Profile"
          >
            <img src={`${import.meta.env.BASE_URL}avatar.png`} alt={profile.name} className="avatar-img" />
          </button>
        </div>
      </header>

      <main className="screen-scroll">
        {/* Today's Focus Hero Card */}
        <section className="card focus-hero-card" aria-label="Today's Focus Summary">
          <div className="focus-hero-top">
            <div>
              <div className="focus-status-row">
                <span className="emerald-dot" aria-hidden="true" />
                <span className="focus-status-label">TODAY&apos;S FOCUS</span>
              </div>
              <div className="focus-big-time">{formatMinutesToHM(totalTodayMinutes)}</div>
              <p className="focus-goal-sub">
                {pct}% of your daily {Math.round(goalMinutes / 60)}-hour goal reached
              </p>
            </div>

            <div className="ring-wrap" aria-label={`${pct}% of daily goal`}>
              <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke="var(--track-emerald)"
                  strokeWidth={strokeWidth}
                />
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke="#00B578"
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  transform={`rotate(-90 ${size / 2} ${size / 2})`}
                  style={{ transition: 'stroke-dashoffset 0.4s ease' }}
                />
              </svg>
              <span className="ring-pct">{pct}%</span>
            </div>
          </div>

          <div className="hero-divider" />

          <div className="hero-stats-grid">
            <div className="hero-stat-item">
              <span className="hero-stat-kicker">SESSIONS</span>
              <span className="hero-stat-val">{profile.todaySessionsDone} done</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-kicker">STREAK</span>
              <span className="hero-stat-val emerald">{profile.streakDays} days</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-kicker">EFFICIENCY</span>
              <span className="hero-stat-val">{profile.focusRate}%</span>
            </div>
          </div>
        </section>

        {/* Your Subjects */}
        <section aria-label="Your Subjects">
          <div className="section-header-row">
            <span className="section-kicker">YOUR SUBJECTS</span>
            <button type="button" className="manage-btn" onClick={onOpenManageSubjects}>
              <span>Manage</span>
              <Pencil size={13} strokeWidth={2.1} />
            </button>
          </div>

          <div className="subjects-stack">
            {subjects.map((subj) => {
              const subjPct = Math.min(100, Math.round((subj.todayMinutes / subj.goalMinutes) * 100));
              const goalHoursText =
                subj.goalMinutes % 60 === 0
                  ? `${subj.goalMinutes / 60}h`
                  : formatMinutesToHM(subj.goalMinutes);
              return (
                <button
                  key={subj.id}
                  type="button"
                  className="subject-row-card"
                  onClick={() => onSelectSubject(subj.id)}
                >
                  <div className="subject-left">
                    <div className="subject-icon-box">
                      <SubjectIcon icon={subj.icon} size={20} />
                    </div>
                    <div>
                      <div className="subject-title">{subj.name}</div>
                      <div className="subject-goal">Goal: {goalHoursText} today</div>
                    </div>
                  </div>

                  <div className="subject-right">
                    <span className="subject-time">{formatMinutesToHM(subj.todayMinutes)}</span>
                    <div className="mini-progress-track">
                      <div
                        className="mini-progress-fill"
                        style={{ width: `${subjPct}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Focus Tip */}
        <button
          type="button"
          className="card focus-tip-card"
          onClick={onCycleTip}
          title="Tap for another focus tip"
          style={{ width: '100%', textAlign: 'left' }}
        >
          <div className="tip-icon-wrap">
            <Info size={18} strokeWidth={1.9} />
          </div>
          <div>
            <div className="tip-title">FOCUS TIP</div>
            <p className="tip-body">{focusTip}</p>
          </div>
        </button>
      </main>

      {/* Floating Start Focus CTA */}
      <button type="button" className="fab-start-focus" onClick={() => onStartFocus()}>
        <Play size={15} strokeWidth={2.2} />
        <span>Start Focus</span>
      </button>
    </>
  );
}
