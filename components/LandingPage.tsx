
import React from 'react';

interface Props {
  onStart: () => void;
}

const LandingPage: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 to-primary/5 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <nav className="p-6 flex items-center gap-3 relative z-10">
        <div className="bg-gradient-to-br from-primary to-primary-dark p-2 rounded-xl text-white shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-2xl fill-1">health_and_safety</span>
        </div>
        <span className="font-black text-xl tracking-tight uppercase text-slate-900">Nutrofusion Labs</span>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center pt-8 pb-20 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-100 shadow-sm mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-bold text-slate-600 tracking-wide uppercase">Evaluación Médica Gratuita</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-[1.1] mb-6 tracking-tight">
          Pierde peso de forma <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">segura y efectiva</span>
        </h1>

        <p className="text-slate-600 mb-12 text-lg max-w-sm mx-auto leading-relaxed">
          Descubre en menos de 2 minutos si eres candidato para nuestro programa médico de vanguardia sin cirugía.
        </p>

        <button
          onClick={onStart}
          className="group relative w-full max-w-sm h-16 bg-slate-900 text-white font-bold text-lg rounded-2xl shadow-xl shadow-slate-900/20 hover:shadow-2xl hover:shadow-slate-900/30 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className="relative flex items-center justify-center gap-2">
            Empezar Evaluación
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </span>
        </button>

        <div className="mt-10 flex items-center justify-center gap-6 text-slate-400 grayscale opacity-70">
          {/* Placeholders for trust badges if needed, or just text */}
          <div className="flex items-center gap-1"><span className="material-symbols-outlined text-lg">verified</span> <span className="text-xs font-bold">100% Confidencial</span></div>
          <div className="flex items-center gap-1"><span className="material-symbols-outlined text-lg">medical_services</span> <span className="text-xs font-bold">Aval Médico</span></div>
        </div>
      </main>

      <footer className="p-6 text-center text-slate-400 text-xs font-medium border-t border-slate-200/60 bg-white/50 backdrop-blur-sm">
        © 2024 Nutrofusion Labs. Todos los derechos reservados.
      </footer>
    </div>
  );
};

export default LandingPage;
