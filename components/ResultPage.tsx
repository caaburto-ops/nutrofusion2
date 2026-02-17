
import React, { useEffect, useState } from 'react';
import { EvaluationData } from '../types';
import { Header } from './Layout';
import { getHealthSummary } from '../services/geminiService';

interface Props {
  data: EvaluationData;
  bmi: number;
  onBack: () => void;
}

const ResultPage: React.FC<Props> = ({ data, bmi, onBack }) => {
  const [aiSummary, setAiSummary] = useState<string>('Analizando tu perfil...');
  const [isLoading, setIsLoading] = useState(true);

  const isCandidate = bmi >= 27 && !Object.values(data.exclusionCriteria).some(v => v === true);

  useEffect(() => {
    const fetchSummary = async () => {
      const summary = await getHealthSummary(data, bmi);
      setAiSummary(summary);
      setIsLoading(false);
    };
    fetchSummary();
  }, [data, bmi]);

  return (
    <div className="flex flex-col min-h-screen pb-32">
      <Header title="Resultado de Evaluación" onBack={onBack} />
      
      <main className="p-6 space-y-8">
        <div className="text-center py-6">
          <div className={`inline-flex items-center justify-center size-24 rounded-full mb-6 ${isCandidate ? 'bg-emerald-50' : 'bg-red-50'}`}>
            <span className={`material-symbols-outlined text-6xl ${isCandidate ? 'text-emerald-500' : 'text-red-500'}`}>
              {isCandidate ? 'check_circle' : 'info'}
            </span>
          </div>
          <h2 className="text-2xl font-black leading-tight text-slate-900 mb-4">
            {isCandidate 
              ? '¡Buenas noticias! Eres candidato potencial para el programa.' 
              : 'Actualmente no cumples los criterios para este programa.'}
          </h2>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full mb-4">
            <span className="material-symbols-outlined text-xs text-slate-500">cloud_done</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Datos sincronizados con éxito</span>
          </div>
          <p className="text-slate-500 text-base">
            {isCandidate 
              ? 'Tu perfil ha sido registrado correctamente en nuestro sistema central. El siguiente paso es una evaluación médica presencial.' 
              : 'Tus respuestas han sido guardadas. Podemos ofrecerte alternativas nutricionales personalizadas para ayudarte a alcanzar tus metas.'}
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100">
          <div className="flex-1 text-center">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Tu Cálculo de IMC</h3>
            <div className="flex items-baseline justify-center gap-2 mb-3">
              <span className="text-5xl font-black text-primary">{bmi.toFixed(1)}</span>
              <span className="text-lg font-bold text-slate-300">kg/m²</span>
            </div>
            <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-black uppercase tracking-wide ${
              bmi >= 30 ? 'bg-amber-100 text-amber-700' : bmi >= 25 ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'
            }`}>
              {bmi >= 30 ? 'Obesidad' : bmi >= 25 ? 'Sobrepeso' : 'Peso Saludable'}
            </div>
          </div>
        </div>

        <section className="bg-slate-50 p-6 rounded-3xl space-y-4">
          <h3 className="font-black text-slate-900 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary fill-1">smart_toy</span> 
            Análisis Nutrofusion AI
          </h3>
          <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
            {isLoading ? (
              <div className="space-y-2 animate-pulse">
                <div className="h-4 w-full bg-slate-200 rounded"></div>
                <div className="h-4 w-3/4 bg-slate-200 rounded"></div>
              </div>
            ) : aiSummary}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="font-black text-slate-900 text-lg">Próximos Pasos</h3>
          <div className="space-y-4">
            {[
              { id: 1, title: 'Revisión en base de datos', desc: 'Tus datos ya están en nuestro Google Sheet para revisión médica.' },
              { id: 2, title: 'Llamada de confirmación', desc: 'Un asesor validará tus datos hoy mismo.' },
              { id: 3, title: 'Evaluación presencial', desc: 'Cita con especialista para estudios clínicos.' }
            ].map(step => (
              <div key={step.id} className="flex gap-4 p-4 bg-white rounded-2xl border border-slate-100">
                <div className="size-8 bg-primary/10 text-primary rounded-full flex items-center justify-center font-black text-xs shrink-0">{step.id}</div>
                <div>
                  <h4 className="font-bold text-sm text-slate-800">{step.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-slate-100 z-40">
        <div className="max-w-md mx-auto space-y-3">
          <button className="w-full h-16 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center gap-2 text-lg uppercase tracking-wide">
            {isCandidate ? 'Agendar consulta ahora' : 'Solicitar Evaluación Nutricional'}
            <span className="material-symbols-outlined">calendar_month</span>
          </button>
          <div className="flex items-center justify-center gap-2 text-slate-400">
            <span className="material-symbols-outlined text-[10px]">lock</span>
            <p className="text-[10px] font-bold">Tus datos están protegidos y son estrictamente confidenciales</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
