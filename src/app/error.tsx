'use client';

import React, { useEffect } from 'react';
import { ShieldAlert, RefreshCw } from 'lucide-react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {

    console.error('Next.js Page Error boundary caught exception:', error);
  }, [error]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh] p-6 select-none text-center">
      <div className="max-w-md w-full p-8 rounded-3xl bg-zinc-900/40 border border-red-500/20 backdrop-blur-md relative overflow-hidden flex flex-col items-center">

        <div className="absolute -top-16 w-32 h-32 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />


        <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-6 shrink-0 shadow-[0_0_15px_rgba(239,68,68,0.1)]">
          <ShieldAlert className="w-8 h-8" />
        </div>


        <h2 className="text-lg font-extrabold text-white tracking-tight font-sans">
          Sync Connection Failed
        </h2>


        <p className="text-xs text-zinc-500 font-medium leading-relaxed mt-2.5 max-w-xs font-sans">
          We encountered an issue syncing database course credentials. Check your network or verify your Supabase settings in `.env.local`.
        </p>


        <div className="w-full bg-zinc-950/60 border border-zinc-800/60 rounded-xl p-3 my-5 font-mono text-[9px] text-zinc-400 text-left overflow-x-auto">
          <span className="text-red-400 block font-bold mb-1">Diagnostic Log:</span>
          {error.message || 'Unknown network error. Failed to resolve client request.'}
        </div>


        <button
          onClick={() => reset()}
          className="flex items-center justify-center gap-2 px-5 py-2.5 w-full rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-bold text-xs tracking-wider uppercase transition-all duration-300 shadow-[0_0_20px_rgba(239,68,68,0.25)] cursor-pointer outline-none border-none"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Retry Sync Session
        </button>
      </div>
    </div>
  );
}
