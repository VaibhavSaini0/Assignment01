'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
  GraduationCap
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'courses', label: 'My Courses', icon: BookOpen },
  { id: 'performance', label: 'Performance', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <>
      {/* Vertical Sidebar: Visible on Tablet and Desktop */}
      <aside className="hidden md:flex flex-col h-screen sticky top-0 bg-zinc-950 border-r border-zinc-900 z-30 lg:w-64 md:w-20 transition-all duration-300 select-none">
        {/* Logo Section */}
        <div className="h-20 flex items-center px-6 border-b border-zinc-900 gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-600 shrink-0">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div className="hidden lg:flex flex-col">
            <span className="font-bold text-white text-sm tracking-wider uppercase font-sans">
              Nexus<span className="text-amber-500">Edu</span>
            </span>
            <span className="text-[10px] text-zinc-500 font-medium tracking-wider uppercase">
              Dashboard
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-8 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative w-full flex items-center justify-center lg:justify-start gap-4 px-4 py-3 rounded-xl text-sm font-semibold transition-colors duration-200 outline-none cursor-pointer group ${isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
              >
                {/* Snapping Background Highlight */}
                {isActive && (
                  <motion.span
                    layoutId="sidebar-highlight"
                    className="absolute inset-0 rounded-xl bg-zinc-900 border border-zinc-800"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}

                {/* Icon */}
                <Icon className={`w-5 h-5 shrink-0 z-10 transition-transform duration-300 group-hover:scale-105 ${isActive ? 'text-amber-500' : 'text-zinc-500 group-hover:text-zinc-300'
                  }`} />

                {/* Label (Hidden on tablet, shown on desktop) */}
                <span className="hidden lg:block z-10 font-sans tracking-wide">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Minimal Footer */}
        <div className="hidden lg:block p-6 border-t border-zinc-900 text-[10px] text-zinc-600 font-medium tracking-wide">
          © 2026 NexusEdu Inc.
        </div>
      </aside>

      {/* Bottom Navigation Bar: Visible on Mobile Only */}
      <nav className="flex md:hidden fixed bottom-0 left-0 right-0 h-16 bg-zinc-950/95 border-t border-zinc-900 z-40 justify-around items-center px-4 select-none pb-safe">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center justify-center px-3 py-1.5 rounded-xl text-[10px] font-semibold transition-colors duration-200 cursor-pointer outline-none ${isActive ? 'text-white' : 'text-zinc-500'
                }`}
            >
              {/* Snapping Background Highlight */}
              {isActive && (
                <motion.span
                  layoutId="mobile-sidebar-highlight"
                  className="absolute inset-0 rounded-xl bg-zinc-900 border border-zinc-800"
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}

              <Icon className={`w-5 h-5 z-10 mb-0.5 ${isActive ? 'text-amber-500' : 'text-zinc-500'}`} />
              <span className="z-10 text-[9px] scale-90 font-sans tracking-wide">
                {item.label.split(' ').pop()}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
