
import React from 'react';
import { EvaluationData } from '../types';
import { Header, FooterAction } from './Layout';

interface Props {
  data: EvaluationData;
  updateData: (updates: Partial<EvaluationData>) => void;
  onNext: () => void;
  onBack: () => void;
  isSubmitting?: boolean;
}

const Step4: React.FC<Props> = ({ data, updateData, onNext, onBack, isSubmitting = false }) => {
  const goals = ['5-10kg', '10-20kg', '+20kg'];

  return (
    <div className="flex flex-col min-h-screen pb-28 bg-slate-50">
      <Header title="Compromiso y Finalización" step={4} totalSteps={4} progress={100} onBack={onBack} />

      <main className="p-6 max-w-md mx-auto w-full space-y-8 animate-fade-in-up">

        <section>
          <div className="flex items-center gap-3 mb-4">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-black text-sm">7</span>
            <h3 className="font-black text-xl text-slate-900">Expectativas</h3>
          </div>
          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700 ml-1">¿Cuál es tu resultado esperado?</label>
              <div className="grid grid-cols-3 gap-3">
                {goals.map(g => (
                  <button
                    key={g}
                    onClick={() => updateData({ weightGoal: g })}
                    className={`py-4 rounded-2xl text-xs font-black transition-all duration-200 shadow-sm ${data.weightGoal === g
                        ? 'bg-primary text-white shadow-primary/25 scale-[1.05]'
                        : 'bg-white text-slate-400 hover:text-slate-600'
                      }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between p-5 bg-white border-2 border-slate-100 rounded-3xl shadow-sm">
              <div className="max-w-[70%]">
                <p className="font-black text-slate-900 text-base">Coaching 6 meses</p>
                <p className="text-xs font-medium text-slate-500 mt-1">Garantiza resultados sostenibles.</p>
              </div>
              <div className="flex bg-slate-100 p-1.5 rounded-xl">
                <button onClick={() => updateData({ coachingCommitment: true })} className={`px-4 py-2 text-xs font-black rounded-lg transition-all ${data.coachingCommitment ? 'bg-white shadow-sm text-primary' : 'text-slate-400'}`}>SÍ</button>
                <button onClick={() => updateData({ coachingCommitment: false })} className={`px-4 py-2 text-xs font-black rounded-lg transition-all ${!data.coachingCommitment ? 'bg-white shadow-sm text-slate-600' : 'text-slate-400'}`}>NO</button>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-black text-sm">8</span>
            <h3 className="font-black text-xl text-slate-900">Motivación</h3>
          </div>
          <div className="space-y-4 bg-white p-5 rounded-3xl border-2 border-slate-50 shadow-sm">
            <label className="text-sm font-bold text-slate-700 block text-center mb-2">Nivel de motivación (1 al 10)</label>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                <button
                  key={n}
                  onClick={() => updateData({ motivation: n })}
                  className={`h-12 rounded-xl border-2 font-black text-sm transition-all duration-200 ${data.motivation === n
                      ? 'border-primary bg-primary text-white shadow-lg shadow-primary/20 scale-110'
                      : 'border-slate-100 text-slate-300 hover:border-slate-200 hover:text-slate-400'
                    }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="flex justify-between px-1 pt-2 border-t border-slate-50">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Baja</span>
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Imparable</span>
            </div>
          </div>
        </section>

        <section className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100 space-y-4">
          <h3 className="text-xs font-black text-blue-600 uppercase tracking-widest flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-sm">verified_user</span> Legal
          </h3>
          <div className="space-y-4">
            <label className="flex gap-4 cursor-pointer group items-start">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={data.legalConfirmed}
                  onChange={e => updateData({ legalConfirmed: e.target.checked })}
                  className="peer h-6 w-6 rounded-lg border-2 border-slate-300 text-primary focus:ring-primary/20 transition-all checked:border-primary checked:bg-primary"
                />
                <span className="material-symbols-outlined absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-base pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity">check</span>
              </div>
              <span className="text-xs text-slate-600 font-medium leading-relaxed pt-1">Confirmo que la información proporcionada es <strong>veraz y completa</strong>.</span>
            </label>
            <label className="flex gap-4 cursor-pointer group items-start">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={data.privacyAccepted}
                  onChange={e => updateData({ privacyAccepted: e.target.checked })}
                  className="peer h-6 w-6 rounded-lg border-2 border-slate-300 text-primary focus:ring-primary/20 transition-all checked:border-primary checked:bg-primary"
                />
                <span className="material-symbols-outlined absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-base pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity">check</span>
              </div>
              <span className="text-xs text-slate-600 font-medium leading-relaxed pt-1">Acepto la <strong>Política de Privacidad</strong> y el tratamiento de mis datos.</span>
            </label>
            <label className="flex gap-4 cursor-pointer group items-start">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={data.medicalDisclaimer}
                  onChange={e => updateData({ medicalDisclaimer: e.target.checked })}
                  className="peer h-6 w-6 rounded-lg border-2 border-slate-300 text-primary focus:ring-primary/20 transition-all checked:border-primary checked:bg-primary"
                />
                <span className="material-symbols-outlined absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-base pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity">check</span>
              </div>
              <span className="text-xs text-slate-600 italic font-medium leading-relaxed pt-1">Entiendo que esta evaluación <strong>no sustituye</strong> una consulta médica profesional.</span>
            </label>
          </div>
        </section>
      </main>

      <FooterAction
        label={isSubmitting ? "Enviando..." : "Enviar Evaluación"}
        onClick={onNext}
        icon={isSubmitting ? "sync" : "send"}
      />
    </div>
  );
};

export default Step4;
