"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SearchX, ArrowLeft, Home, Terminal } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 relative overflow-hidden font-sans text-slate-400">
      
      {/* 1. BACKGROUND GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />
      
      {/* 2. AMBIENT GLOW */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="text-center relative z-10 max-w-lg px-6">
        
        {/* Icon Container */}
        <div className="inline-flex items-center justify-center w-24 h-24 mb-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl relative group">
           <div className="absolute inset-0 bg-indigo-500/10 rounded-3xl blur-xl group-hover:bg-indigo-500/20 transition-all duration-500" />
           <SearchX size={48} className="text-indigo-500 relative z-10" />
        </div>

        {/* Error Code & Message */}
        <div className="flex items-center justify-center gap-2 mb-4">
           <Terminal size={14} className="text-slate-600" />
           <p className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Error 404: Resource_Not_Found</p>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          Page not found
        </h1>
        
        <p className="text-lg text-slate-400 mb-10 leading-relaxed">
          The resource you are looking for has been moved, deleted, or perhaps the URL path is incorrect.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => router.back()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-all duration-200 font-medium"
          >
            <ArrowLeft size={18} />
            <span>Go back</span>
          </button>
          
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-200 font-medium border border-indigo-500/50"
          >
            <Home size={18} />
            <span>Return Home</span>
          </Link>
        </div>

        {/* Footer Meta */}
        <div className="mt-16 pt-8 border-t border-slate-800/50 opacity-50">
           <p className="text-[10px] font-mono text-slate-600 uppercase">
             System_ID: NULL_POINTER // Path_Invalid
           </p>
        </div>

      </div>
    </main>
  );
}