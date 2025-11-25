import React from 'react';
import { LayoutDashboard, BookOpen, GraduationCap, MessageSquareText, Settings } from 'lucide-react';
import { AppTab } from '../types';

interface BottomNavProps {
  currentTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  labels: {
    dashboard: string;
    plan: string;
    tutor: string;
    interview: string;
    settings: string;
  };
}

const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onTabChange, labels }) => {
  const navItems = [
    { id: AppTab.DASHBOARD, label: labels.dashboard, icon: LayoutDashboard },
    { id: AppTab.PLAN, label: labels.plan, icon: BookOpen },
    { id: AppTab.TUTOR, label: labels.tutor, icon: MessageSquareText },
    { id: AppTab.INTERVIEW, label: labels.interview, icon: GraduationCap },
    { id: AppTab.SETTINGS, label: labels.settings, icon: Settings },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-200 pb-[env(safe-area-inset-bottom)] z-50">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                isActive ? 'text-blue-600' : 'text-gray-400'
              } transition-colors duration-200 active:scale-95`}
            >
              <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;