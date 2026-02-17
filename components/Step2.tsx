
import React from 'react';
import { EvaluationData } from '../types';
import { Header, FooterAction } from './Layout';

interface Props {
  data: EvaluationData;
  updateData: (updates: Partial<EvaluationData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const Step2: React.FC<Props> = ({ data, updateData, onNext, onBack }) => {
  const strategies = [
    'Nutricionista', 'Entrenador', 'Dieta supervisada',
    'Dieta comercial', 'Ayuno', 'Terapia', 'Cirugía', 'Ninguna'
  ];

  const toggleStrategy = (strategy: string) => {
    const next = data.strategies.includes(strategy)
      ? data.strategies.filter(s => s !== strategy)
      : [...data.strategies, strategy];
    updateData({ strategies: next });
  };

  return (
    <div className="flex flex-col min-h-screen pb-28 bg-slate-50">
      <Header title="Salud y Antropometría" step={2} totalSteps={4} progress={50} onBack={onBack} />

      <main className="p-6 max-w-md mx-auto w-full space-y-8 animate-fade-in-up">

        <section className="space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-black text-sm">2</span>
            <h3 className="font-black text-xl text-slate-900">Antropometría</h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="group">
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Peso actual</label>
              <div className="relative">
                <input
                  type="number"
                  value={data.weight || ''}
                  onChange={e => updateData({ weight: parseFloat(e.target.value) || 0 })}
                  className="w-full h-16 pl-5 pr-12 rounded-2xl border-slate-200 bg-white text-2xl font-black text-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm transition-all placeholder:text-slate-200"
                  placeholder="00.0"
                />
                <span className="absolute right-5 top-1/2 -translate-y-1/2 text-sm font-black text-slate-400">kg</span>
              </div>
            </div>
            <div className="group">
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Estatura</label>
              <div className="relative">
                <input
                  type="number"
                  value={data.height || ''}
                  onChange={e => updateData({ height: parseFloat(e.target.value) || 0 })}
                  className="w-full h-16 pl-5 pr-12 rounded-2xl border-slate-200 bg-white text-2xl font-black text-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm transition-all placeholder:text-slate-200"
                  placeholder="000"
                />
                <span className="absolute right-5 top-1/2 -translate-y-1/2 text-sm font-black text-slate-400">cm</span>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4 pt-4 border-t border-slate-200/50">
          <div className="flex items-center gap-3 mb-2">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-black text-sm">3</span>
            <h3 className="font-black text-xl text-slate-900">Historial</h3>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-sm font-bold text-slate-700 mb-3 ml-1">¿Intentos previos de bajar de peso?</p>
              <div className="space-y-3">
                {['Sí, múltiples veces', 'Sí, 1-2 veces', 'No'].map(option => (
                  <label key={option} className={`flex items-center p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 group ${data.prevAttempts === option
                      ? 'border-primary bg-primary/5 shadow-md shadow-primary/10'
                      : 'border-slate-100 bg-white hover:border-slate-200'
                    }`}>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${data.prevAttempts === option ? 'border-primary' : 'border-slate-300 group-hover:border-slate-400'
                      }`}>
                      {data.prevAttempts === option && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                    </div>
                    <span className={`ml-3 text-sm font-bold transition-colors ${data.prevAttempts === option ? 'text-slate-900' : 'text-slate-600'
                      }`}>{option}</span>
                    <input
                      type="radio"
                      name="prevAttempts"
                      checked={data.prevAttempts === option}
                      onChange={() => updateData({ prevAttempts: option })}
                      className="hidden"
                    />
                  </label>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-bold text-slate-700 mb-3 ml-1">Estrategias utilizadas</p>
              <div className="grid grid-cols-2 gap-3">
                {strategies.map(s => (
                  <button
                    key={s}
                    onClick={() => toggleStrategy(s)}
                    className={`p-4 rounded-2xl border-2 text-xs font-bold transition-all duration-200 ${data.strategies.includes(s)
                        ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-[1.02]'
                        : 'bg-white border-slate-100 text-slate-500 hover:border-primary/30 hover:bg-slate-50'
                      }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterAction label="Siguiente" onClick={onNext} />
    </div>
  );
};

export default Step2;
