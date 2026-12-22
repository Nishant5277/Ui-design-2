import React, { useState } from 'react';
import { ArrowLeft, Layers, Globe, BarChart2, Play, SubjectIcon, ThemeTriggerButton } from './Icons';
import { formatMinutesToHM, WORLD_LEADERBOARD } from '../data/initialData';

export function GroupsView({ groups, bgHex, onOpenThemeModal, onToggleJoin, onStartGroupSession, onBack }) {
  return (
    <>
      <header className="top-bar">
        <button type="button" className="icon-circle-btn" onClick={onBack} aria-label="Back to Home">
          <ArrowLeft size={18} strokeWidth={2} />
        </button>
        <h1 className="top-bar-title">Study Groups</h1>
        <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} />
      </header>

      <main className="screen-scroll">
        <section className="card" style={{ padding: 18, marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <div className="subject-blue-badge" style={{ width: 38, height: 38, borderRadius: 11 }}>
              <Layers size={18} />
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>29 Peers Studying Now</div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                Join a live room to stay accountable
              </div>
            </div>
          </div>
        </section>

        <div className="section-header-row">
          <span className="section-kicker">YOUR &amp; RECOMMENDED GROUPS</span>
        </div>

        <div className="subjects-stack">
          {groups.map((g) => (
            <div key={g.id} className="card" style={{ padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <span className="subject-title">{g.name}</span>
                    {g.activeNow && <span className="emerald-dot" title="Active now" />}
                  </div>
                  <div className="subject-goal" style={{ marginTop: 2 }}>{g.topic}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 6 }}>
                    {g.membersOnline} online • {g.totalMembers} members
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleJoin(g.id)}
                  style={{
                    padding: '7px 13px',
                    borderRadius: 9999,
                    fontSize: 12,
                    fontWeight: 700,
                    background: g.joined ? 'var(--bg-tile)' : 'var(--ink-charcoal)',
                    color: g.joined ? 'var(--ink-primary)' : 'var(--ink-on-charcoal)',
                  }}
                >
                  {g.joined ? 'Joined' : 'Join'}
                </button>
              </div>

              {g.joined && (
                <button
                  type="button"
                  onClick={() => onStartGroupSession(g.name)}
                  style={{
                    marginTop: 12,
                    width: '100%',
                    height: 36,
                    borderRadius: 11,
                    background: 'var(--bg-tile)',
                    fontSize: 12.5,
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    color: 'var(--ink-primary)',
                  }}
                >
                  <Play size={12} fill="currentColor" />
                  <span>Join Live Focus Sprint</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

export function WorldView({ subjects, bgHex, onOpenThemeModal, onBack }) {
  const [filter, setFilter] = useState('today');
  const myMinutes = subjects.reduce((s, x) => s + x.todayMinutes, 0);

  return (
    <>
      <header className="top-bar">
        <button type="button" className="icon-circle-btn" onClick={onBack} aria-label="Back to Home">
          <ArrowLeft size={18} strokeWidth={2} />
        </button>
        <h1 className="top-bar-title">World Focus</h1>
        <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} />
      </header>

      <main className="screen-scroll">
        <section className="card focus-hero-card" style={{ marginBottom: 16 }}>
          <div className="focus-status-row">
            <span className="emerald-dot" />
            <span className="focus-status-label">LIVE GLOBAL COMMUNITY</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div className="focus-big-time" style={{ fontSize: 30 }}>12,480</div>
              <p className="focus-goal-sub">Students focusing worldwide right now</p>
            </div>
            <div
              className="subject-blue-badge"
              style={{ background: 'var(--emerald-soft-bg)', color: 'var(--emerald-soft-ink)' }}
            >
              <Globe size={22} />
            </div>
          </div>
        </section>

        <div className="section-header-row">
          <span className="section-kicker">LEADERBOARD</span>
          <div style={{ display: 'flex', gap: 6 }}>
            {['today', 'week'].map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 9999,
                  fontSize: 11.5,
                  fontWeight: 700,
                  background: filter === key ? 'var(--ink-charcoal)' : 'var(--bg-tile)',
                  color: filter === key ? 'var(--ink-on-charcoal)' : 'var(--ink-secondary)',
                  textTransform: 'capitalize',
                }}
              >
                {key}
              </button>
            ))}
          </div>
        </div>

        <div className="sessions-list">
          {WORLD_LEADERBOARD.map((row) => (
            <div
              key={row.rank}
              className="card session-item-card"
              style={{
                borderColor: row.isMe ? 'var(--ink-charcoal)' : undefined,
                background: row.isMe ? 'var(--bg-inset)' : 'var(--bg-card)',
              }}
            >
              <div className="session-item-left">
                <div
                  className="session-icon-circle"
                  style={{
                    background: row.rank <= 3 ? 'var(--ink-charcoal)' : 'var(--bg-tile)',
                    color: row.rank <= 3 ? 'var(--ink-on-charcoal)' : 'var(--ink-primary)',
                    fontSize: 13,
                    fontWeight: 800,
                  }}
                >
                  {row.rank}
                </div>
                <div>
                  <div className="session-item-title">
                    {row.name} {row.isMe ? '(You)' : ''}
                  </div>
                  <div className="session-item-meta">
                    {row.subject} • {row.streak} streak
                  </div>
                </div>
              </div>
              <span className="session-item-dur">
                {row.isMe
                  ? formatMinutesToHM(filter === 'week' ? myMinutes * 5 : myMinutes)
                  : filter === 'week'
                    ? `${parseInt(row.hours, 10) * 5}h 20m`
                    : row.hours}
              </span>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

export function StatsView({ subjects, profile, bgHex, onOpenThemeModal, onSelectSubject, onBack }) {
  const totalToday = subjects.reduce((s, x) => s + x.todayMinutes, 0);
  const totalWeek = subjects.reduce((s, x) => s + x.weekMinutes, 0);

  return (
    <>
      <header className="top-bar">
        <button type="button" className="icon-circle-btn" onClick={onBack} aria-label="Back to Home">
          <ArrowLeft size={18} strokeWidth={2} />
        </button>
        <h1 className="top-bar-title">Focus Stats</h1>
        <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} />
      </header>

      <main className="screen-scroll">
        <section className="card subject-hero-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <div className="subject-kicker">ANALYTICS</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>Weekly Overview</div>
            </div>
            <div className="subject-blue-badge">
              <BarChart2 size={21} />
            </div>
          </div>

          <div className="subject-metrics-grid">
            <div className="metric-inset-box">
              <div className="metric-inset-kicker">TODAY</div>
              <div className="metric-inset-val">{formatMinutesToHM(totalToday)}</div>
              <div className="metric-inset-sub">{profile.todaySessionsDone} sessions</div>
            </div>
            <div className="metric-inset-box">
              <div className="metric-inset-kicker">THIS WEEK</div>
              <div className="metric-inset-val">{formatMinutesToHM(totalWeek)}</div>
              <div className="metric-inset-sub">Efficiency: {profile.focusRate}%</div>
            </div>
          </div>
        </section>

        <div className="section-header-row">
          <span className="section-kicker">SUBJECT BREAKDOWN</span>
        </div>

        <div className="subjects-stack">
          {subjects.map((subj) => {
            const share = totalWeek > 0 ? Math.round((subj.weekMinutes / totalWeek) * 100) : 0;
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
                    <div className="subject-goal">{share}% of weekly study</div>
                  </div>
                </div>

                <div className="subject-right">
                  <span className="subject-time">{formatMinutesToHM(subj.weekMinutes)}</span>
                  <div className="mini-progress-track">
                    <div className="mini-progress-fill" style={{ width: `${share}%` }} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </>
  );
}
