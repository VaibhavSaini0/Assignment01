import React from 'react';

export default function CourseSkeleton() {
  return (
    <div className="relative flex flex-col justify-between h-full p-6 bg-zinc-900/25 border border-zinc-800/40 rounded-3xl overflow-hidden animate-pulse">

      <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />


      <div className="flex items-start justify-between">

        <div className="w-11 h-11 rounded-xl bg-zinc-800/60 border border-zinc-800/40" />


        <div className="w-16 h-3 bg-zinc-800/60 rounded-md mt-1.5" />
      </div>


      <div className="mt-8 mb-6 space-y-2.5">
        <div className="w-3/4 h-4 bg-zinc-800/60 rounded-md" />
        <div className="w-1/2 h-4 bg-zinc-800/60 rounded-md" />
      </div>


      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <div className="w-12 h-3 bg-zinc-800/60 rounded-md" />
          <div className="w-8 h-3 bg-zinc-800/60 rounded-md" />
        </div>


        <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
          <div className="w-1/3 h-full bg-zinc-800/80 rounded-full" />
        </div>
      </div>
    </div>
  );
}
