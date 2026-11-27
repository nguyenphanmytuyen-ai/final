import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Compass, UserRound } from 'lucide-react';
import { useGame } from '../../store/GameContext.js';
import { selectDailyQuestsStatus } from '../../store/selectors.js';

export const BottomNav: React.FC = () => {
  const { state, now } = useGame();
  const dailyStatus = selectDailyQuestsStatus(state, now);
  const uncompletedDailies = dailyStatus.totalCount - dailyStatus.completedCount;

  const navItems = [
    { to: '/play', label: 'Tổng quan', icon: LayoutDashboard, exact: true },
    { to: '/play/quests', label: 'Nhiệm vụ', icon: Compass, badge: uncompletedDailies > 0 ? uncompletedDailies : undefined },
    { to: '/play/wardrobe', label: 'Nhân vật', icon: UserRound },
  ];

  return (
    <nav
      className="mobile-bottom-nav md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0D142B]/92 backdrop-blur-xl border-t border-indigo-200/15 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      aria-label="Điều hướng chính di động"
    >
      <div className="flex items-center justify-around h-[68px]">
        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center w-full h-full py-1 min-w-0 min-h-[48px] select-none transition-colors ${
                  isActive ? 'text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="relative">
                    <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110 drop-shadow-[0_0_8px_rgba(45,212,191,0.55)]' : ''}`} />
                    {item.badge !== undefined && (
                      <span className="absolute -top-1 -right-2 px-1.5 py-0.2 rounded-full bg-indigo-500 text-caption font-bold text-white font-pixel shadow-sm">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-caption mt-1 font-medium tracking-tight">
                    {item.label}
                  </span>
                  {isActive && (
                    <span className="absolute bottom-1 w-7 h-0.5 rounded-full bg-gradient-to-r from-teal-400 to-indigo-400 shadow-[0_0_8px_rgba(45,212,191,0.65)]" />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
