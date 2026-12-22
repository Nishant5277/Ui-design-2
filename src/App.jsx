import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  FOCUS_TIPS,
  INITIAL_ACHIEVEMENTS,
  INITIAL_GROUPS,
  INITIAL_PROFILE,
  INITIAL_SETTINGS,
  INITIAL_SUBJECTS,
} from './data/initialData';
import { BG_PRESETS, FONT_PRESETS, buildThemeVars, loadGoogleFontIfNeeded } from './utils/themeEngine';
import BottomNav from './components/BottomNav';
import HomeView from './components/HomeView';
import FocusSessionView from './components/FocusSessionView';
import SubjectDetailView from './components/SubjectDetailView';
import ProfileView from './components/ProfileView';
import { GroupsView, WorldView, StatsView } from './components/SecondaryTabs';
import {
  ThemeStyleModal,
  ManageSubjectsModal,
  SubjectSettingsModal,
  ProfileEditModal,
  AccountSettingsModal,
  AchievementDetailModal,
} from './components/Modals';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [focusSubjectId, setFocusSubjectId] = useState('physics');

  // Theme & Font state for whole UI
  const [bgHex, setBgHex] = useState('#F8F9FB');
  const [fontId, setFontId] = useState('jakarta');
  const [customFontFamily, setCustomFontFamily] = useState('');
  const [fontStyle, setFontStyle] = useState('normal');
  const [letterSpacing, setLetterSpacing] = useState('normal');
  const [showThemeModal, setShowThemeModal] = useState(false);

  const [subjects, setSubjects] = useState(INITIAL_SUBJECTS);
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [achievements] = useState(INITIAL_ACHIEVEMENTS);
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const [tipIndex, setTipIndex] = useState(0);

  // Modals state
  const [showManageSubjects, setShowManageSubjects] = useState(false);
  const [showSubjectSettings, setShowSubjectSettings] = useState(false);
  const [showProfileEdit, setShowProfileEdit] = useState(false);
  const [accountSettingsTab, setAccountSettingsTab] = useState(null);
  const [selectedAchievement, setSelectedAchievement] = useState(null);

  // Toast state
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2600);
  }, []);

  // Apply background color & font style variables to the root element for the entire UI
  useEffect(() => {
    const vars = buildThemeVars(bgHex, { fontId, customFontFamily, fontStyle, letterSpacing });
    const root = document.documentElement;
    Object.entries(vars).forEach(([key, value]) => {
      if (key.startsWith('--')) {
        root.style.setProperty(key, value);
      }
    });
  }, [bgHex, fontId, customFontFamily, fontStyle, letterSpacing]);

  const handleApplyCustomFont = (fontName) => {
    loadGoogleFontIfNeeded(fontName);
    setCustomFontFamily(fontName);
    setFontId('custom');
    showToast(`Font set to ${fontName}`);
  };

  const handleShuffleTheme = () => {
    const currentBgIdx = BG_PRESETS.findIndex((p) => p.hex.toUpperCase() === bgHex.toUpperCase());
    const nextBg = BG_PRESETS[(currentBgIdx + 1) % BG_PRESETS.length];
    const currentFontIdx = FONT_PRESETS.findIndex((f) => f.id === fontId);
    const nextFont = FONT_PRESETS[(currentFontIdx + 1) % FONT_PRESETS.length];

    setBgHex(nextBg.hex);
    setFontId(nextFont.id);
    showToast(`${nextBg.name} • ${nextFont.name}`);
  };

  const handleResetTheme = () => {
    setBgHex('#F8F9FB');
    setFontId('jakarta');
    setCustomFontFamily('');
    setFontStyle('normal');
    setLetterSpacing('normal');
    showToast('Reset to default style');
  };

  const handleSelectTab = (tabId) => {
    setSelectedSubjectId(null);
    setActiveTab(tabId);
  };

  const handleStartFocus = (subjectId) => {
    setFocusSubjectId(subjectId || selectedSubjectId || subjects[0]?.id || 'physics');
    setIsFocusMode(true);
  };

  const handleCompleteSession = ({ subjectId, durationMin, modeLabel }) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const targetSubject = subjects.find((s) => s.id === subjectId);
    setSubjects((prev) =>
      prev.map((subj) => {
        if (subj.id !== subjectId) return subj;
        const nextToday = subj.todayMinutes + durationMin;
        const nextWeek = subj.weekMinutes + durationMin;
        const nextBars = subj.weeklyBars.map((b) =>
          b.isToday ? { ...b, minutes: b.minutes + durationMin } : b
        );
        const newSession = {
          id: `s-${Date.now()}`,
          title: `${subj.name} Focus Block`,
          time: timeStr,
          mode: modeLabel,
          durationMin,
          icon: 'zap',
        };
        return {
          ...subj,
          todayMinutes: nextToday,
          weekMinutes: nextWeek,
          weeklyBars: nextBars,
          sessions: [newSession, ...subj.sessions],
        };
      })
    );

    setProfile((prev) => ({
      ...prev,
      todaySessionsDone: prev.todaySessionsDone + 1,
      totalSessions: prev.totalSessions + 1,
      totalHours: prev.totalHours + (durationMin >= 45 ? 1 : 0),
    }));

    setIsFocusMode(false);
    showToast(`Logged ${durationMin} min to ${targetSubject?.name || 'Study'}`);
  };

  const handleAddSubject = ({ name, subtitle, goalMinutes, icon }) => {
    const id = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    const newSubj = {
      id,
      name,
      icon,
      subtitle,
      goalMinutes,
      todayMinutes: 0,
      weekMinutes: 0,
      weeklyBars: [
        { day: 'Fri', minutes: 0, cap: 80, shade: 'none' },
        { day: 'Sat', minutes: 0, cap: 80, shade: 'none' },
        { day: 'Sun', minutes: 0, cap: 80, shade: 'none' },
        { day: 'Mon', minutes: 0, cap: 80, shade: 'none' },
        { day: 'Tue', minutes: 0, cap: 80, shade: 'none' },
        { day: 'Wed', minutes: 0, cap: 80, shade: 'none' },
        { day: 'Thu', minutes: 0, cap: 100, shade: 'dark', isToday: true },
      ],
      sessions: [],
    };
    setSubjects((prev) => [...prev, newSubj]);
    showToast(`Added ${name}`);
  };

  const handleUpdateSubjectGoal = (id, goalMinutes) => {
    setSubjects((prev) => prev.map((s) => (s.id === id ? { ...s, goalMinutes } : s)));
  };

  const handleDeleteSubject = (id) => {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
    if (selectedSubjectId === id) setSelectedSubjectId(null);
    showToast('Subject removed');
  };

  const handleSaveSubjectDetails = (id, updates) => {
    setSubjects((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
    showToast('Subject settings saved');
  };

  const handleSaveProfile = (updates) => {
    setProfile((prev) => ({ ...prev, ...updates }));
    showToast('Profile updated');
  };

  const handleToggleSetting = (category, key) => {
    setSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: !prev[category][key],
      },
    }));
  };

  const handleToggleJoinGroup = (groupId) => {
    setGroups((prev) =>
      prev.map((g) => {
        if (g.id !== groupId) return g;
        const nextJoined = !g.joined;
        showToast(nextJoined ? `Joined ${g.name}` : `Left ${g.name}`);
        return {
          ...g,
          joined: nextJoined,
          totalMembers: nextJoined ? g.totalMembers + 1 : Math.max(1, g.totalMembers - 1),
        };
      })
    );
  };

  const activeSubject = subjects.find((s) => s.id === selectedSubjectId) || null;

  return (
    <div className="app-stage">
      <div className="phone-shell">
        {toast && <div className="toast-banner">{toast}</div>}

        {isFocusMode ? (
          <FocusSessionView
            subjects={subjects}
            activeSubjectId={focusSubjectId}
            bgHex={bgHex}
            onOpenThemeModal={() => setShowThemeModal(true)}
            onChangeSubjectId={setFocusSubjectId}
            onClose={() => setIsFocusMode(false)}
            onCompleteSession={handleCompleteSession}
            onNotify={showToast}
          />
        ) : activeSubject ? (
          <>
            <SubjectDetailView
              subject={activeSubject}
              bgHex={bgHex}
              onOpenThemeModal={() => setShowThemeModal(true)}
              onBack={() => setSelectedSubjectId(null)}
              onOpenSettings={() => setShowSubjectSettings(true)}
              onStartSubjectSession={(subjId) => handleStartFocus(subjId)}
            />
            <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
          </>
        ) : (
          <>
            {activeTab === 'home' && (
              <HomeView
                subjects={subjects}
                profile={profile}
                focusTip={FOCUS_TIPS[tipIndex]}
                bgHex={bgHex}
                onCycleTip={() => setTipIndex((i) => (i + 1) % FOCUS_TIPS.length)}
                onOpenProfile={() => handleSelectTab('profile')}
                onOpenManageSubjects={() => setShowManageSubjects(true)}
                onOpenThemeModal={() => setShowThemeModal(true)}
                onSelectSubject={(id) => setSelectedSubjectId(id)}
                onStartFocus={handleStartFocus}
              />
            )}

            {activeTab === 'groups' && (
              <GroupsView
                groups={groups}
                bgHex={bgHex}
                onOpenThemeModal={() => setShowThemeModal(true)}
                onToggleJoin={handleToggleJoinGroup}
                onStartGroupSession={(groupName) => {
                  showToast(`Joined ${groupName} focus sprint`);
                  handleStartFocus(subjects[0]?.id);
                }}
                onBack={() => handleSelectTab('home')}
              />
            )}

            {activeTab === 'world' && (
              <WorldView
                subjects={subjects}
                bgHex={bgHex}
                onOpenThemeModal={() => setShowThemeModal(true)}
                onBack={() => handleSelectTab('home')}
              />
            )}

            {activeTab === 'stats' && (
              <StatsView
                subjects={subjects}
                profile={profile}
                bgHex={bgHex}
                onOpenThemeModal={() => setShowThemeModal(true)}
                onSelectSubject={(id) => setSelectedSubjectId(id)}
                onBack={() => handleSelectTab('home')}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileView
                profile={profile}
                achievements={achievements}
                bgHex={bgHex}
                onOpenThemeModal={() => setShowThemeModal(true)}
                onBack={() => handleSelectTab('home')}
                onOpenProfileSettings={() => setShowProfileEdit(true)}
                onSelectAchievement={(ach) => setSelectedAchievement(ach)}
                onOpenSettingsModal={(cat) => setAccountSettingsTab(cat)}
              />
            )}

            <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
          </>
        )}

        {/* Modals */}
        {showThemeModal && (
          <ThemeStyleModal
            bgHex={bgHex}
            fontId={fontId}
            customFontFamily={customFontFamily}
            fontStyle={fontStyle}
            letterSpacing={letterSpacing}
            onChangeBgHex={(hex) => setBgHex(hex)}
            onChangeFontId={(id) => setFontId(id)}
            onApplyCustomFont={handleApplyCustomFont}
            onChangeFontStyle={(st) => setFontStyle(st)}
            onChangeLetterSpacing={(sp) => setLetterSpacing(sp)}
            onShuffleTheme={handleShuffleTheme}
            onResetTheme={handleResetTheme}
            onClose={() => setShowThemeModal(false)}
          />
        )}

        {showManageSubjects && (
          <ManageSubjectsModal
            subjects={subjects}
            onAddSubject={handleAddSubject}
            onUpdateGoal={handleUpdateSubjectGoal}
            onDeleteSubject={handleDeleteSubject}
            onClose={() => setShowManageSubjects(false)}
          />
        )}

        {showSubjectSettings && activeSubject && (
          <SubjectSettingsModal
            subject={activeSubject}
            onSave={handleSaveSubjectDetails}
            onClose={() => setShowSubjectSettings(false)}
          />
        )}

        {showProfileEdit && (
          <ProfileEditModal
            profile={profile}
            onSave={handleSaveProfile}
            onClose={() => setShowProfileEdit(false)}
          />
        )}

        {accountSettingsTab && (
          <AccountSettingsModal
            category={accountSettingsTab}
            settings={settings}
            onToggle={handleToggleSetting}
            onClose={() => setAccountSettingsTab(null)}
          />
        )}

        {selectedAchievement && (
          <AchievementDetailModal
            achievement={selectedAchievement}
            onClose={() => setSelectedAchievement(null)}
          />
        )}
      </div>
    </div>
  );
}
