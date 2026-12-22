import React, { useState } from 'react';
import { X, SubjectIcon, Shuffle, RotateCcw } from './Icons';
import { BG_PRESETS, CUSTOM_FONT_SUGGESTIONS, FONT_PRESETS } from '../utils/themeEngine';

function ModalShell({ title, onClose, children }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-handle" />
        <div className="modal-head">
          <h2 className="modal-title">{title}</h2>
          <button type="button" className="icon-circle-btn" onClick={onClose} aria-label="Close modal">
            <X size={17} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ThemeStyleModal({
  bgHex,
  fontId,
  customFontFamily,
  fontStyle,
  letterSpacing,
  onChangeBgHex,
  onChangeFontId,
  onApplyCustomFont,
  onChangeFontStyle,
  onChangeLetterSpacing,
  onShuffleTheme,
  onResetTheme,
  onClose,
}) {
  const [showCustomFont, setShowCustomFont] = useState(fontId === 'custom');
  const [fontDraft, setFontDraft] = useState(customFontFamily || '');

  const handleApplyFontSubmit = (e) => {
    e.preventDefault();
    if (!fontDraft.trim()) return;
    onApplyCustomFont(fontDraft.trim());
  };

  return (
    <ModalShell title="Appearance & Font" onClose={onClose}>
      {/* One-tap quick change button */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button
          type="button"
          className="primary-btn"
          style={{ flex: 1, height: 42 }}
          onClick={onShuffleTheme}
        >
          <Shuffle size={15} />
          <span>Cycle Color &amp; Font</span>
        </button>

        <button
          type="button"
          className="secondary-btn"
          style={{ width: 46, height: 42, padding: 0 }}
          onClick={() => {
            onResetTheme();
            setShowCustomFont(false);
            setFontDraft('');
          }}
          title="Reset to default"
          aria-label="Reset appearance to default"
        >
          <RotateCcw size={16} />
        </button>
      </div>

      {/* Background Color Swatches + Custom Color Picker */}
      <div className="form-field">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span className="form-label" style={{ marginBottom: 0 }}>
            BACKGROUND COLOR
          </span>
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--ink-primary)',
              cursor: 'pointer',
              background: 'var(--bg-tile)',
              padding: '4px 10px',
              borderRadius: 9999,
            }}
          >
            <span>Custom</span>
            <input
              type="color"
              value={bgHex}
              onChange={(e) => onChangeBgHex(e.target.value)}
              aria-label="Pick custom background color"
              style={{
                width: 18,
                height: 18,
                border: 'none',
                background: 'none',
                padding: 0,
                cursor: 'pointer',
              }}
            />
          </label>
        </div>

        <div className="bg-swatch-grid">
          {BG_PRESETS.map((preset) => {
            const isActive = preset.hex.toUpperCase() === bgHex.toUpperCase();
            return (
              <button
                key={preset.id}
                type="button"
                className={`bg-swatch-btn ${isActive ? 'active' : ''}`}
                onClick={() => onChangeBgHex(preset.hex)}
              >
                <span className="bg-swatch-circle" style={{ backgroundColor: preset.hex }} />
                <span className="bg-swatch-name">{preset.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Font Style Picker + Custom Font Studio */}
      <div className="form-field" style={{ marginBottom: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span className="form-label" style={{ marginBottom: 0 }}>
            FONT STYLE
          </span>
          <button
            type="button"
            onClick={() => setShowCustomFont((v) => !v)}
            aria-expanded={showCustomFont}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 12,
              fontWeight: 700,
              color: showCustomFont || fontId === 'custom' ? 'var(--ink-on-charcoal)' : 'var(--ink-primary)',
              background: showCustomFont || fontId === 'custom' ? 'var(--ink-charcoal)' : 'var(--bg-tile)',
              padding: '4px 11px',
              borderRadius: 9999,
            }}
          >
            <span>Custom</span>
          </button>
        </div>

        {showCustomFont && (
          <div className="custom-font-panel">
            <form onSubmit={handleApplyFontSubmit} style={{ display: 'flex', gap: 8 }}>
              <input
                className="form-input"
                style={{ height: 38, fontSize: 13 }}
                placeholder="Type any font (e.g. Poppins, Georgia)"
                aria-label="Custom font family name"
                value={fontDraft}
                onChange={(e) => setFontDraft(e.target.value)}
              />
              <button
                type="submit"
                className="primary-btn"
                style={{ width: 'auto', height: 38, padding: '0 14px', fontSize: 12.5, borderRadius: 11 }}
              >
                Apply
              </button>
            </form>

            <div className="chip-row">
              {CUSTOM_FONT_SUGGESTIONS.map((name) => {
                const isUsed = fontId === 'custom' && customFontFamily.toLowerCase() === name.toLowerCase();
                return (
                  <button
                    key={name}
                    type="button"
                    className={`mini-chip-btn ${isUsed ? 'active' : ''}`}
                    onClick={() => {
                      setFontDraft(name);
                      onApplyCustomFont(name);
                    }}
                  >
                    {name}
                  </button>
                );
              })}
            </div>

            <div className="segmented-row">
              <div>
                <span className="form-label" style={{ fontSize: 10.5, marginBottom: 4 }}>
                  STYLE
                </span>
                <div className="segmented-box">
                  {['normal', 'italic'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`segmented-btn ${fontStyle === st ? 'active' : ''}`}
                      onClick={() => onChangeFontStyle(st)}
                      style={{ textTransform: 'capitalize' }}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="form-label" style={{ fontSize: 10.5, marginBottom: 4 }}>
                  SPACING
                </span>
                <div className="segmented-box">
                  {['tight', 'normal', 'wide'].map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      className={`segmented-btn ${letterSpacing === sp ? 'active' : ''}`}
                      onClick={() => onChangeLetterSpacing(sp)}
                      style={{ textTransform: 'capitalize' }}
                    >
                      {sp}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="font-option-list">
          {FONT_PRESETS.map((font) => {
            const isActive = font.id === fontId;
            return (
              <button
                key={font.id}
                type="button"
                className={`font-option-btn ${isActive ? 'active' : ''}`}
                onClick={() => onChangeFontId(font.id)}
                style={{ fontFamily: font.family }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink-primary)' }}>
                    {font.name}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-secondary)', marginTop: 1 }}>
                    {font.sample} • 24:59 Focus
                  </div>
                </div>
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: isActive ? 'var(--ink-primary)' : 'var(--ink-muted)',
                  }}
                >
                  Aa
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <button type="button" className="primary-btn" onClick={onClose}>
        Done
      </button>
    </ModalShell>
  );
}

export function ManageSubjectsModal({ subjects, onAddSubject, onUpdateGoal, onDeleteSubject, onClose }) {
  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [goalHours, setGoalHours] = useState('2');
  const [icon, setIcon] = useState('book');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddSubject({
      name: name.trim(),
      subtitle: subtitle.trim() || 'Focused Practice & Review',
      goalMinutes: Math.max(30, Math.round(Number(goalHours || 2) * 60)),
      icon,
    });
    setName('');
    setSubtitle('');
    setGoalHours('2');
  };

  return (
    <ModalShell title="Manage Subjects" onClose={onClose}>
      <div className="subjects-stack" style={{ marginBottom: 18 }}>
        {subjects.map((subj) => (
          <div
            key={subj.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 12px',
              borderRadius: 14,
              background: 'var(--bg-inset)',
              border: '1px solid var(--border-subtle)',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="subject-icon-box" style={{ width: 36, height: 36, borderRadius: 10 }}>
                <SubjectIcon icon={subj.icon} size={17} />
              </div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{subj.name}</div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-secondary)' }}>
                  Goal: {Math.round((subj.goalMinutes / 60) * 10) / 10}h/day
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button
                type="button"
                onClick={() => onUpdateGoal(subj.id, Math.max(30, subj.goalMinutes - 30))}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-strong)',
                  fontWeight: 700,
                }}
                aria-label={`Decrease ${subj.name} goal`}
              >
                -
              </button>
              <button
                type="button"
                onClick={() => onUpdateGoal(subj.id, subj.goalMinutes + 30)}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-strong)',
                  fontWeight: 700,
                }}
                aria-label={`Increase ${subj.name} goal`}
              >
                +
              </button>
              {subjects.length > 1 && (
                <button
                  type="button"
                  onClick={() => onDeleteSubject(subj.id)}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    background: '#FEECEC',
                    color: '#C93B3B',
                    fontWeight: 700,
                    fontSize: 13,
                  }}
                  aria-label={`Remove ${subj.name}`}
                >
                  ×
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleAdd} style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 14 }}>
        <div className="form-field">
          <label className="form-label" htmlFor="new-subject-name">
            ADD NEW SUBJECT
          </label>
          <input
            id="new-subject-name"
            className="form-input"
            placeholder="e.g. Computer Science"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="new-subject-sub">
            FOCUS TOPIC
          </label>
          <input
            id="new-subject-sub"
            className="form-input"
            placeholder="e.g. Algorithms & Data Structures"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          <div>
            <label className="form-label" htmlFor="new-subject-goal">
              DAILY GOAL (HOURS)
            </label>
            <input
              id="new-subject-goal"
              type="number"
              min="0.5"
              max="8"
              step="0.5"
              className="form-input"
              value={goalHours}
              onChange={(e) => setGoalHours(e.target.value)}
            />
          </div>

          <div>
            <span className="form-label">ICON</span>
            <div style={{ display: 'flex', gap: 6 }}>
              {['atom', 'flask', 'binary', 'book'].map((ic) => (
                <button
                  key={ic}
                  type="button"
                  onClick={() => setIcon(ic)}
                  style={{
                    flex: 1,
                    height: 42,
                    borderRadius: 12,
                    border: icon === ic ? '1.5px solid var(--ink-charcoal)' : '1px solid var(--border-strong)',
                    background: icon === ic ? 'var(--bg-tile)' : 'var(--bg-inset)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SubjectIcon icon={ic} size={17} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <button type="submit" className="primary-btn">
          Add Subject
        </button>
      </form>
    </ModalShell>
  );
}

export function SubjectSettingsModal({ subject, onSave, onClose }) {
  const [name, setName] = useState(subject.name);
  const [subtitle, setSubtitle] = useState(subject.subtitle);
  const [goalMinutes, setGoalMinutes] = useState(String(subject.goalMinutes));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(subject.id, {
      name: name.trim() || subject.name,
      subtitle: subtitle.trim() || subject.subtitle,
      goalMinutes: Math.max(15, parseInt(goalMinutes, 10) || subject.goalMinutes),
    });
    onClose();
  };

  return (
    <ModalShell title={`${subject.name} Settings`} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label className="form-label" htmlFor="edit-subj-name">
            SUBJECT NAME
          </label>
          <input
            id="edit-subj-name"
            className="form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="edit-subj-sub">
            CURRENT FOCUS TOPIC
          </label>
          <input
            id="edit-subj-sub"
            className="form-input"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="edit-subj-goal">
            DAILY GOAL (MINUTES)
          </label>
          <input
            id="edit-subj-goal"
            type="number"
            min="15"
            max="480"
            step="15"
            className="form-input"
            value={goalMinutes}
            onChange={(e) => setGoalMinutes(e.target.value)}
          />
        </div>

        <button type="submit" className="primary-btn">
          Save Changes
        </button>
      </form>
    </ModalShell>
  );
}

export function ProfileEditModal({ profile, onSave, onClose }) {
  const [name, setName] = useState(profile.name);
  const [title, setTitle] = useState(profile.title);
  const [dailyGoalHours, setDailyGoalHours] = useState(String(Math.round(profile.dailyGoalMinutes / 60)));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      name: name.trim() || profile.name,
      title: title.trim() || profile.title,
      dailyGoalMinutes: Math.max(60, Math.round(Number(dailyGoalHours || 6) * 60)),
    });
    onClose();
  };

  return (
    <ModalShell title="Edit Profile" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label className="form-label" htmlFor="prof-name">
            FULL NAME
          </label>
          <input
            id="prof-name"
            className="form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="prof-title">
            BIO TAGLINE
          </label>
          <input
            id="prof-title"
            className="form-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="prof-goal">
            DAILY FOCUS GOAL (HOURS)
          </label>
          <input
            id="prof-goal"
            type="number"
            min="1"
            max="16"
            className="form-input"
            value={dailyGoalHours}
            onChange={(e) => setDailyGoalHours(e.target.value)}
          />
        </div>

        <button type="submit" className="primary-btn">
          Save Profile
        </button>
      </form>
    </ModalShell>
  );
}

const SETTINGS_META = {
  notifications: {
    title: 'Notification Settings',
    items: [
      { key: 'sessionCompleteChime', label: 'Session End Chime', desc: 'Play gentle bell when timer finishes' },
      { key: 'breakReminders', label: 'Pomodoro Break Alerts', desc: 'Notify after 25m focus blocks' },
      { key: 'dailyGoalNudge', label: 'Daily Goal Reminder', desc: 'Evening nudge if goal is incomplete' },
      { key: 'streakAlerts', label: 'Streak Protection', desc: 'Warn before midnight if streak is at risk' },
    ],
  },
  privacy: {
    title: 'Privacy & Security',
    items: [
      { key: 'showOnWorldLeaderboard', label: 'World Leaderboard', desc: 'Appear in daily global rankings' },
      { key: 'shareLiveStatusInGroups', label: 'Live Group Status', desc: 'Show active subject to study peers' },
      { key: 'anonymousAnalytics', label: 'Usage Diagnostics', desc: 'Share anonymized crash reports' },
    ],
  },
  calendars: {
    title: 'Connected Calendars',
    items: [
      { key: 'googleCalendar', label: 'Google Calendar', desc: 'Sync study blocks automatically' },
      { key: 'appleCalendar', label: 'Apple iCloud Calendar', desc: 'Two-way focus schedule sync' },
      { key: 'notionSync', label: 'Notion Study Tracker', desc: 'Log completed sessions to Notion' },
    ],
  },
};

export function AccountSettingsModal({ category, settings, onToggle, onClose }) {
  const meta = SETTINGS_META[category];
  if (!meta) return null;
  const current = settings[category];

  return (
    <ModalShell title={meta.title} onClose={onClose}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
        {meta.items.map((item) => {
          const isOn = Boolean(current[item.key]);
          return (
            <div
              key={item.key}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: 14,
                background: 'var(--bg-inset)',
                border: '1px solid var(--border-subtle)',
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--ink-primary)' }}>{item.label}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-secondary)', marginTop: 2 }}>{item.desc}</div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={isOn}
                className={`toggle-switch ${isOn ? 'on' : ''}`}
                onClick={() => onToggle(category, item.key)}
              >
                <span className="toggle-knob" />
              </button>
            </div>
          );
        })}
      </div>

      <button type="button" className="primary-btn" onClick={onClose}>
        Done
      </button>
    </ModalShell>
  );
}

export function AchievementDetailModal({ achievement, onClose }) {
  if (!achievement) return null;
  return (
    <ModalShell title={achievement.title} onClose={onClose}>
      <p style={{ fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.55, marginBottom: 16 }}>
        {achievement.detail}
      </p>
      <div
        style={{
          padding: '12px 14px',
          borderRadius: 14,
          background: 'var(--emerald-soft-bg)',
          color: 'var(--emerald-soft-ink)',
          fontSize: 13,
          fontWeight: 700,
          marginBottom: 16,
        }}
      >
        Unlocked • Requirement: {achievement.description}
      </div>
      <button type="button" className="primary-btn" onClick={onClose}>
        Awesome
      </button>
    </ModalShell>
  );
}
