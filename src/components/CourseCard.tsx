'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Atom,
  Sparkles,
  Globe,
  Database,
  BookOpen,
  ArrowUpRight,
  X,
  CheckCircle2,
  Play,
  Loader2
} from 'lucide-react';
import { Course } from '@/lib/types';

interface CourseCardProps {
  course: Course;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Atom: Atom,
  Sparkles: Sparkles,
  Globe: Globe,
  Database: Database,
};

const SYLLABUS_MAP: Record<string, string[]> = {
  Atom: [
    'Reusable Patterns & Dynamic Composition',
    'Custom State Reducers with Hooks',
    'Concurrent Mode, Transitions & Suspense',
    'Performance Optimization & Benchmarking'
  ],
  Sparkles: [
    'Animations Foundation & Motion Containers',
    'Spring Physics, Stiffness & Damping Control',
    'LayoutSnapping with layoutId Animators',
    'Keyframe Sequences & Custom SVG Morphs'
  ],
  Globe: [
    'React Server Components & Server Boundaries',
    'Nested Dynamic Layouts & Router Hooks',
    'Streaming Responses & Progressive Rendering',
    'Server Actions, Revalidation & Cache Rules'
  ],
  Database: [
    'Relational Schema Design & Keys Constraints',
    'Row Level Security (RLS) Policy Rules',
    'Realtime Subscriptions & Postgres Channels',
    'Database Triggers & Custom SQL Functions'
  ]
};

export default function CourseCard({ course }: CourseCardProps) {
  const Icon = ICON_MAP[course.icon_name] || BookOpen;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoadingCurriculum, setIsLoadingCurriculum] = useState(true);
  const [isStartingLesson, setIsStartingLesson] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [mounted, setMounted] = useState(false);


  useEffect(() => {
    setMounted(true);
  }, []);


  useEffect(() => {
    if (isModalOpen) {
      setIsLoadingCurriculum(true);
      setShowSuccess(false);
      const timer = setTimeout(() => {
        setIsLoadingCurriculum(false);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [isModalOpen]);


  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
      }
    };
    if (isModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);


  const getFormattedDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffTime = Math.abs(now.getTime() - date.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays <= 1) return 'Added today';
      if (diffDays <= 7) return `Added ${diffDays} days ago`;

      return `Added ${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
    } catch {
      return 'Active';
    }
  };

  const startLessonSession = () => {
    setIsStartingLesson(true);
    setTimeout(() => {
      setIsStartingLesson(false);
      setShowSuccess(true);
    }, 1200);
  };

  const chapters = SYLLABUS_MAP[course.icon_name] || [
    'Introduction to course contents',
    'Fundamental syntax & operations',
    'Advanced integrations and tools',
    'Final capstone review'
  ];

  return (
    <>
      <div
        onClick={() => setIsModalOpen(true)}
        className="relative flex flex-col justify-between h-full p-6 select-none cursor-pointer group"
      >

        <div className="flex items-start justify-between">

          <div className="w-11 h-11 rounded-xl flex items-center justify-center border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors duration-300 group-hover:text-amber-500 group-hover:border-amber-500/20 shadow-sm">
            <Icon className="w-5 h-5" />
          </div>


          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-1.5">
            {getFormattedDate(course.created_at)}
          </span>
        </div>


        <div className="mt-8 mb-6 group/title flex items-end justify-between">
          <h3 className="text-sm font-bold text-zinc-200 tracking-tight leading-snug font-sans group-hover:text-white transition-colors duration-200 pr-4">
            {course.title}
          </h3>
          <span className="p-1 rounded-lg bg-zinc-950 border border-zinc-850 text-zinc-500 group-hover:text-zinc-300 group-hover:bg-zinc-900 transition-all duration-300 translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 shrink-0">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>


        <div className="space-y-3">
          <div className="flex justify-between items-end text-xs">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Progress</span>
            <span className="font-bold text-zinc-300 font-mono">{course.progress}%</span>
          </div>


          <div className="relative w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${course.progress}%` }}
              transition={{
                type: 'spring',
                stiffness: 80,
                damping: 14,
                delay: 0.3,
              }}
              className="absolute top-0 left-0 h-full rounded-full bg-amber-600"
            />
          </div>
        </div>
      </div>


      {mounted && typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">

              <div className="absolute inset-0" onClick={() => setIsModalOpen(false)} />


              <motion.div
                initial={{ scale: 0.93, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-md w-full p-6 relative flex flex-col shadow-2xl z-10 select-none"
              >

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="absolute right-4 top-4 w-7 h-7 bg-zinc-950 border border-zinc-850 hover:bg-zinc-800 hover:text-white text-zinc-400 rounded-lg flex items-center justify-center transition-colors cursor-pointer outline-none"
                >
                  <X className="w-4 h-4" />
                </button>


                <div className="flex items-center gap-3.5 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-amber-500 shadow-sm shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white tracking-tight leading-snug font-sans">
                      {course.title}
                    </h2>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mt-0.5">
                      Course Syllabus Curriculum
                    </span>
                  </div>
                </div>


                <div className="bg-zinc-950/40 border border-zinc-850 rounded-2xl p-4 mb-6">
                  <div className="flex justify-between items-center text-xs mb-2">
                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Overall Completion</span>
                    <span className="font-bold text-zinc-300 font-mono">{course.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-600 rounded-full"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>


                <div className="flex-1 min-h-[160px] flex flex-col justify-center">
                  {isLoadingCurriculum ? (

                    <div className="space-y-4 animate-pulse w-full">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded bg-zinc-800 shrink-0" />
                          <div className="h-3.5 bg-zinc-800 rounded-md flex-1" style={{ width: i % 2 === 0 ? '80%' : '60%' }} />
                        </div>
                      ))}
                    </div>
                  ) : (

                    <div className="space-y-3.5 w-full">
                      {chapters.map((chapterName, idx) => {
                        const chapterProgress = (idx + 1) * 25;
                        const isChapterCompleted = course.progress >= chapterProgress;
                        return (
                          <div key={idx} className="flex items-start gap-3 text-xs leading-relaxed">
                            <CheckCircle2 className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
                              isChapterCompleted ? 'text-amber-500 fill-amber-500/10' : 'text-zinc-700'
                            }`} />
                            <span className={isChapterCompleted ? 'text-zinc-200 font-medium' : 'text-zinc-400'}>
                              {chapterName}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>


                <div className="mt-8">
                  {showSuccess ? (
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold text-xs"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Interactive Sandbox Environment Ready!
                    </motion.div>
                  ) : (
                    <button
                      disabled={isStartingLesson || isLoadingCurriculum}
                      onClick={startLessonSession}
                      className="flex items-center justify-center gap-2 px-5 py-2.5 w-full rounded-xl bg-amber-600 hover:bg-amber-700 disabled:bg-zinc-800 disabled:text-zinc-500 text-white font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer outline-none border-none shadow-sm"
                    >
                      {isStartingLesson ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Provisioning Sandbox Environment...
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-white" />
                          Start Lessons Sandbox
                      </>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
      document.body
    )}
  </>
);
}
