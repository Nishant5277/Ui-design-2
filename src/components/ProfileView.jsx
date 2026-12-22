import React from 'react';
import {
  ArrowLeft,
  Settings,
  Zap,
  Shield,
  Award,
  Star,
  Bell,
  Link2,
  ChevronRight,
  ThemeTriggerButton,
} from './Icons';

function AchievementIcon({ tone }) {
  switch (tone) {
    case 'amber':
      return (
        <div className="ach-icon-circle" style={{ background: '#FEF7E0', color: '#E29E00' }}>
          <Zap size={17} strokeWidth={2.1} />
        </div>
      );
    case 'slate':
      return (
        <div className="ach-icon-circle" style={{ background: 'var(--bg-tile)', color: 'var(--ink-charcoal)' }}>
          <Shield size={17} strokeWidth={2.1} />
        </div>
      );
    case 'blue':
      return (
        <div className="ach-icon-circle" style={{ background: '#EEF4FF', color: '#146EF5' }}>
          <Award size={17} strokeWidth={2.1} />
        </div>
      );
    case 'purple':
      return (
        <div className="ach-icon-circle" style={{ background: '#F4EEFF', color: '#8A38F5' }}>
          <Star size={17} strokeWidth={2.1} />
        </div>
      );
    default:
      return null;
  }
}

export default function ProfileView({
  profile,
  achievements,
  bgHex,
  onOpenThemeModal,
  onBack,
  onOpenProfileSettings,
  onSelectAchievement,
  onOpenSettingsModal,
}) {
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

        <h1 className="top-bar-title">Your Profile</h1>

        <div className="top-bar-right">
          <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} />
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onOpenProfileSettings}
            aria-label="Profile settings"
          >
            <Settings size={18} strokeWidth={1.9} />
          </button>
        </div>
      </header>

      <main className="screen-scroll">
        {/* Profile Hero Card */}
        <section className="card profile-hero-card">
          <div className="profile-avatar-ring">
            <div className="profile-avatar-inner">
              <img src={`${import.meta.env.BASE_URL}avatar.png`} alt={profile.name} className="avatar-img" />
            </div>
            <span className="level-badge" aria-label={`Level ${profile.level}`}>
              {profile.level}
            </span>
          </div>

          <h2 className="profile-name">{profile.name}</h2>
          <p className="profile-subtitle">
            Focus Level {profile.level} • {profile.title}
          </p>

          <div className="profile-badges-row">
            <span className="profile-pill">
              <span aria-hidden="true">🔥</span>
              <span>{profile.streakDays} Day Streak</span>
            </span>
            <span className="profile-pill">
              <span aria-hidden="true">🎓</span>
              <span>{profile.topPercentile}</span>
            </span>
          </div>
        </section>

        {/* 3 Summary Stats */}
        <section className="profile-stats-row" aria-label="Study Statistics">
          <div className="card profile-stat-card">
            <div className="profile-stat-num">{profile.totalHours}h</div>
            <div className="profile-stat-label">TOTAL STUDY</div>
          </div>
          <div className="card profile-stat-card">
            <div className="profile-stat-num">{profile.totalSessions}</div>
            <div className="profile-stat-label">SESSIONS</div>
          </div>
          <div className="card profile-stat-card">
            <div className="profile-stat-num">{profile.focusRate}%</div>
            <div className="profile-stat-label">FOCUS RATE</div>
          </div>
        </section>

        {/* Recent Achievements */}
        <section aria-label="Recent Achievements">
          <h3 className="sessions-heading">Recent Achievements</h3>
          <div className="achievements-grid">
            {achievements.map((ach) => (
              <button
                key={ach.id}
                type="button"
                className="card achievement-card"
                onClick={() => onSelectAchievement(ach)}
              >
                <AchievementIcon tone={ach.tone} />
                <div>
                  <div className="ach-title">{ach.title}</div>
                  <div className="ach-sub">{ach.description}</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Settings List */}
        <section className="card settings-card" aria-label="Account Settings">
          <button
            type="button"
            className="settings-row"
            onClick={() => onOpenSettingsModal('notifications')}
          >
            <span className="settings-row-left">
              <Bell size={18} strokeWidth={1.85} color="var(--ink-secondary)" />
              <span>Notification Settings</span>
            </span>
            <ChevronRight size={17} color="var(--ink-muted)" />
          </button>

          <button
            type="button"
            className="settings-row"
            onClick={() => onOpenSettingsModal('privacy')}
          >
            <span className="settings-row-left">
              <Shield size={18} strokeWidth={1.85} color="var(--ink-secondary)" />
              <span>Privacy &amp; Security</span>
            </span>
            <ChevronRight size={17} color="var(--ink-muted)" />
          </button>

          <button
            type="button"
            className="settings-row"
            onClick={() => onOpenSettingsModal('calendars')}
          >
            <span className="settings-row-left">
              <Link2 size={18} strokeWidth={1.85} color="var(--ink-secondary)" />
              <span>Connected Calendars</span>
            </span>
            <ChevronRight size={17} color="var(--ink-muted)" />
          </button>
        </section>
      </main>
    </>
  );
}
