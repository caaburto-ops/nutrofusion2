
import React from 'react';

interface HeaderProps {
  title: string;
  step?: number;
  totalSteps?: number;
  progress?: number;
  onBack?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, step, totalSteps, progress, onBack }) => {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
      <div className="max-w-md mx-auto px-4 pt-4 pb-2">
        <div className="flex items-center mb-6 relative">
          {onBack && (
            <button
              onClick={onBack}
              className="absolute left-0 p-2 -ml-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
          )}
          <h1 className="w-full text-center font-black text-lg text-slate-800 tracking-tight">{title}</h1>
        </div>

        {step !== undefined && totalSteps !== undefined && (
          <div className="space-y-3 mb-2">
            <div className="flex justify-between items-end px-1">
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary/80">Paso {step} de {totalSteps}</span>
              </div>
              <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">{Math.round(progress || 0)}%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden shadow-inner">
              <div
                className="bg-gradient-to-r from-primary to-blue-400 h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(43,124,238,0.3)]"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export const FooterAction: React.FC<{ label: string; onClick: () => void; icon?: string }> = ({ label, onClick, icon = 'arrow_forward' }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-white/0 z-40 pb-8">
      <div className="max-w-md mx-auto">
        <button
          onClick={onClick}
          className="group w-full h-14 bg-slate-900 text-white font-bold rounded-2xl shadow-xl shadow-slate-900/20 hover:shadow-2xl hover:shadow-slate-900/30 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 transition-all duration-300"
        >
          {label}
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform duration-300">{icon}</span>
        </button>
      </div>
    </div>
  );
};
