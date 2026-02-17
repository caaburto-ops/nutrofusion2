
import React, { useState, useCallback, useMemo } from 'react';
import { Step, EvaluationData, initialData } from './types';
import LandingPage from './components/LandingPage';
import Step1 from './components/Step1';
import Step2 from './components/Step2';
import Step3 from './components/Step3';
import Step4 from './components/Step4';
import ResultPage from './components/ResultPage';
import { submitToGoogleSheet } from './services/sheetService';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.Landing);
  const [data, setData] = useState<EvaluationData>(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateData = useCallback((updates: Partial<EvaluationData>) => {
    setData(prev => ({ ...prev, ...updates }));
  }, []);

  const bmi = useMemo(() => {
    if (data.weight > 0 && data.height > 0) {
      const heightInMeters = data.height / 100;
      return data.weight / (heightInMeters * heightInMeters);
    }
    return 0;
  }, [data.weight, data.height]);

  const handleNext = useCallback(async () => {
    if (currentStep === Step.Step4) {
      setIsSubmitting(true);
      try {
        await submitToGoogleSheet(data, bmi);
        setCurrentStep(Step.Result);
      } catch (error) {
        console.error("Error final:", error);
        setCurrentStep(Step.Result); // Avanzamos igual para no frustrar al usuario
      } finally {
        setIsSubmitting(false);
      }
    } else {
      switch (currentStep) {
        case Step.Landing: setCurrentStep(Step.Step1); break;
        case Step.Step1: setCurrentStep(Step.Step2); break;
        case Step.Step2: setCurrentStep(Step.Step3); break;
        case Step.Step3: setCurrentStep(Step.Step4); break;
        default: break;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep, data, bmi]);

  const handleBack = useCallback(() => {
    switch (currentStep) {
      case Step.Step1: setCurrentStep(Step.Landing); break;
      case Step.Step2: setCurrentStep(Step.Step1); break;
      case Step.Step3: setCurrentStep(Step.Step2); break;
      case Step.Step4: setCurrentStep(Step.Step3); break;
      case Step.Result: setCurrentStep(Step.Step4); break;
      default: break;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center">
      <div className="w-full max-w-md bg-white shadow-2xl min-h-screen flex flex-col overflow-x-hidden">
        {currentStep === Step.Landing && (
          <LandingPage onStart={handleNext} />
        )}
        {currentStep === Step.Step1 && (
          <Step1 data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />
        )}
        {currentStep === Step.Step2 && (
          <Step2 data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />
        )}
        {currentStep === Step.Step3 && (
          <Step3 data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />
        )}
        {currentStep === Step.Step4 && (
          <Step4 
            data={data} 
            updateData={updateData} 
            onNext={handleNext} 
            onBack={handleBack} 
            isSubmitting={isSubmitting}
          />
        )}
        {currentStep === Step.Result && (
          <ResultPage data={data} bmi={bmi} onBack={handleBack} />
        )}
      </div>
    </div>
  );
};

export default App;
