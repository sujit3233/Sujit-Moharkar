
import React from 'react';

interface NavbarProps {
  onOpenInfo: (type: 'how-it-works' | 'privacy' | 'help') => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenInfo }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 py-4 px-6 md:px-12 flex justify-between items-center shadow-sm">
      <div className="flex items-center space-x-3">
        <div className="relative w-10 h-10 flex items-center justify-center bg-indigo-600 rounded-xl overflow-hidden shadow-lg group">
          <svg className="w-6 h-6 text-white z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
            <circle cx="11" cy="11" r="3" fill="currentColor" fillOpacity="0.3" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-800 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        <div>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-tight">DecisionLens AI</h1>
            <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-wider">Powered by NexVoid</p>
          </div>
        </div>
      </div>
      <div className="hidden md:flex space-x-6 text-sm font-medium text-slate-600">
        <button onClick={() => onOpenInfo('how-it-works')} className="hover:text-indigo-600 transition-colors">How it works</button>
        <button onClick={() => onOpenInfo('privacy')} className="hover:text-indigo-600 transition-colors">Privacy</button>
        <button onClick={() => onOpenInfo('help')} className="hover:text-indigo-600 transition-colors">Help</button>
      </div>
    </nav>
  );
};

export default Navbar;
