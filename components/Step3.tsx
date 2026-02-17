
import React from 'react';
import { EvaluationData } from '../types';
import { Header, FooterAction } from './Layout';

interface Props {
  data: EvaluationData;
  updateData: (updates: Partial<EvaluationData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const Step3: React.FC<Props> = ({ data, updateData, onNext, onBack }) => {
  const medications = ['Orlistat', 'Liraglutida', 'Semaglutida', 'Fentermina'];
  const comorbidities = [
    'Hipertensión Arterial', 'Diabetes Tipo 2 / Prediabetes',
    'Hígado Graso (NAFLD)', 'Dislipidemia', 'Apnea del Sueño'
  ];
  const exclusions = [
    'Cirugía previa en esófago', 'Cirugía bariátrica previa',
    'Embarazo o lactancia', 'Trastorno alimentario activo'
  ];

  const toggleItem = (list: string[], item: string, key: keyof EvaluationData) => {
    const next = list.includes(item) ? list.filter(i => i !== item) : [...list, item];
    updateData({ [key]: next });
  };

  return (
    <div className="flex flex-col min-h-screen pb-28 bg-slate-50">
      <Header title="Historial Médico" step={3} totalSteps={4} progress={75} onBack={onBack} />

      <main className="p-6 max-w-md mx-auto w-full space-y-8 animate-fade-in-up">

        <section>
          <div className="flex items-center gap-3 mb-4">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-black text-sm">4</span>
            <h3 className="font-black text-xl text-slate-900">Medicamentos</h3>
          </div>

          <div className="bg-white border-2 border-slate-100 rounded-3xl p-5 space-y-6 shadow-sm">
            <p className="text-sm text-slate-500 font-medium">Selecciona si tomas alguno actualmente:</p>
            <div className="grid grid-cols-2 gap-3">
              {medications.map(m => (
                <button
                  key={m}
                  onClick={() => toggleItem(data.meds, m, 'meds')}
                  className={`p-3 rounded-2xl border-2 text-xs font-bold transition-all duration-200 ${data.meds.includes(m)
                      ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-[1.02]'
                      : 'border-slate-50 bg-slate-50 text-slate-500 hover:border-slate-200'
                    }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-50">
              <p className="text-sm font-bold text-slate-700 mb-3">¿Uso actual?</p>
              <div className="flex gap-2 p-1.5 bg-slate-100 rounded-2xl">
                <button
                  onClick={() => updateData({ currentUse: true })}
                  className={`flex-1 py-3 text-sm font-black rounded-xl transition-all shadow-sm ${data.currentUse ? 'bg-white text-primary shadow-md' : 'text-slate-400 hover:text-slate-500'}`}
                >SÍ</button>
                <button
                  onClick={() => updateData({ currentUse: false })}
                  className={`flex-1 py-3 text-sm font-black rounded-xl transition-all shadow-sm ${!data.currentUse ? 'bg-white text-slate-700 shadow-md' : 'text-slate-400 hover:text-slate-500'}`}
                >NO</button>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-black text-sm">5</span>
            <h3 className="font-black text-xl text-slate-900">Comorbilidades</h3>
          </div>
          <div className="space-y-3">
            {comorbidities.map(c => (
              <label key={c} className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer ${data.comorbidities.includes(c)
                  ? 'border-primary bg-primary/5 shadow-md shadow-primary/5'
                  : 'border-slate-100 bg-white hover:border-slate-200'
                }`}>
                <span className={`text-sm font-bold transition-colors ${data.comorbidities.includes(c) ? 'text-slate-900' : 'text-slate-600'
                  }`}>{c}</span>
                <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors ${data.comorbidities.includes(c) ? 'bg-primary border-primary' : 'border-slate-300'
                  }`}>
                  {data.comorbidities.includes(c) && <span className="material-symbols-outlined text-white text-sm font-bold">check</span>}
                </div>
                <input
                  type="checkbox"
                  checked={data.comorbidities.includes(c)}
                  onChange={() => toggleItem(data.comorbidities, c, 'comorbidities')}
                  className="hidden"
                />
              </label>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-black text-sm">6</span>
            <h3 className="font-black text-xl text-slate-900">Criterios de Exclusión</h3>
          </div>
          <div className="bg-white border-2 border-slate-100 rounded-3xl overflow-hidden divide-y-2 divide-slate-50 shadow-sm">
            {exclusions.map(ex => (
              <div key={ex} className="p-5 flex items-center justify-between gap-4">
                <span className="text-xs font-bold text-slate-600 leading-tight">{ex}</span>
                <div className="flex bg-slate-100 p-1 rounded-xl shrink-0">
                  <button
                    onClick={() => updateData({ exclusionCriteria: { ...data.exclusionCriteria, [ex]: true } })}
                    className={`px-3 py-1.5 text-[10px] font-black rounded-lg transition-all ${data.exclusionCriteria[ex] ? 'bg-white shadow-sm text-primary' : 'text-slate-400'}`}
                  >SÍ</button>
                  <button
                    onClick={() => updateData({ exclusionCriteria: { ...data.exclusionCriteria, [ex]: false } })}
                    className={`px-3 py-1.5 text-[10px] font-black rounded-lg transition-all ${data.exclusionCriteria[ex] === false ? 'bg-white shadow-sm text-slate-700' : 'text-slate-400'}`}
                  >NO</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <FooterAction label="Siguiente" onClick={onNext} />
    </div>
  );
};

export default Step3;
