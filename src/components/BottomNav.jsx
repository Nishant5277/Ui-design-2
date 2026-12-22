import React from 'react';
import { Home, Layers, Globe, BarChart2, User } from './Icons';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'groups', label: 'Groups', Icon: Layers },
  { id: 'world', label: 'World', Icon: Globe },
  { id: 'stats', label: 'Stats', Icon: BarChart2 },
  { id: 'profile', label: 'Profile', Icon: User },
];

export default function BottomNav({ activeTab, onSelectTab }) {
  return (
    <nav className="bottom-nav" aria-label="Primary Navigation">
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            className={`nav-tab-btn ${isActive ? 'active' : ''}`}
            onClick={() => onSelectTab(id)}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon size={20} strokeWidth={isActive ? 2.25 : 1.75} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
