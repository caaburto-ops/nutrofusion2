
import React from 'react';
import { EvaluationData } from '../types';
import { Header, FooterAction } from './Layout';

interface Props {
  data: EvaluationData;
  updateData: (updates: Partial<EvaluationData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const Step1: React.FC<Props> = ({ data, updateData, onNext, onBack }) => {
  const ageRanges = ['18–24', '25–34', '35–44', '45–54', '55–65', 'Más de 65'];

  return (
    <div className="flex flex-col min-h-screen pb-28 bg-slate-50">
      <Header title="Datos Iniciales" step={1} totalSteps={4} progress={25} onBack={onBack} />

      <main className="p-6 max-w-md mx-auto w-full space-y-8 animate-fade-in-up">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Comencemos</h2>
          <p className="text-slate-500 mt-2 font-medium">Cuéntanos un poco sobre ti para personalizar tu evaluación.</p>
        </div>

        <div className="space-y-6">
          <div className="group">
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Nombre completo</label>
            <input
              type="text"
              value={data.fullName}
              onChange={e => updateData({ fullName: e.target.value })}
              className="w-full h-14 px-5 rounded-2xl border-slate-200 bg-white text-lg font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm transition-all placeholder:text-slate-300"
              placeholder="Ej. Juan Pérez"
            />
          </div>

          <div className="group">
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">País de residencia</label>
            <div className="relative">
              <input
                type="text"
                value={data.country}
                onChange={e => updateData({ country: e.target.value })}
                className="w-full h-14 pl-12 pr-5 rounded-2xl border-slate-200 bg-white text-lg font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm transition-all placeholder:text-slate-300"
                placeholder="Selecciona tu país"
              />
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">public</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-3 ml-1">Rango de edad</label>
            <div className="grid grid-cols-2 gap-3">
              {ageRanges.map(range => (
                <button
                  key={range}
                  onClick={() => updateData({ ageRange: range })}
                  className={`h-14 rounded-2xl border-2 font-bold text-sm transition-all duration-200 ${data.ageRange === range
                      ? 'bg-primary border-primary text-white shadow-lg shadow-primary/25 scale-[1.02]'
                      : 'bg-white border-slate-100 text-slate-500 hover:border-primary/30 hover:bg-slate-50'
                    }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-3 ml-1">Sexo biológico</label>
            <div className="space-y-3">
              {['Mujer', 'Hombre', 'Prefiero no indicar'].map(sex => (
                <label key={sex} className={`flex items-center p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 group ${data.gender === sex
                    ? 'border-primary bg-primary/5 shadow-md shadow-primary/10'
                    : 'border-slate-100 bg-white hover:border-slate-200'
                  }`}>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${data.gender === sex ? 'border-primary' : 'border-slate-300 group-hover:border-slate-400'
                    }`}>
                    {data.gender === sex && <div className="w-3 h-3 rounded-full bg-primary" />}
                  </div>
                  <span className={`ml-4 text-base font-bold transition-colors ${data.gender === sex ? 'text-slate-900' : 'text-slate-600'
                    }`}>{sex}</span>
                  <input
                    type="radio"
                    name="gender"
                    checked={data.gender === sex}
                    onChange={() => updateData({ gender: sex })}
                    className="hidden"
                  />
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">WhatsApp</label>
            <div className="flex gap-3">
              <select className="h-14 w-28 pl-4 pr-8 rounded-2xl border-slate-200 bg-white text-slate-700 font-bold focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm appearance-none cursor-pointer">
                <option>+34</option>
                <option>+52</option>
                <option>+57</option>
                <option>+1</option>
                <option>+54</option>
                <option>+56</option>
              </select>
              <input
                type="tel"
                value={data.whatsapp}
                onChange={e => updateData({ whatsapp: e.target.value })}
                className="flex-1 h-14 px-5 rounded-2xl border-slate-200 bg-white text-lg font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm transition-all placeholder:text-slate-300"
                placeholder="Número celular"
              />
            </div>
          </div>

          <div className="group">
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Correo electrónico</label>
            <div className="relative">
              <input
                type="email"
                value={data.email}
                onChange={e => updateData({ email: e.target.value })}
                className="w-full h-14 pl-12 pr-5 rounded-2xl border-slate-200 bg-white text-lg font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm transition-all placeholder:text-slate-300"
                placeholder="nombre@correo.com"
              />
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">mail</span>
            </div>
          </div>
        </div>
      </main>

      <FooterAction label="Siguiente" onClick={onNext} />
    </div>
  );
};

export default Step1;
