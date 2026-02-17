
export enum Step {
  Landing = 'landing',
  Step1 = 'step1',
  Step2 = 'step2',
  Step3 = 'step3',
  Step4 = 'step4',
  Result = 'result'
}

export interface EvaluationData {
  // Step 1
  fullName: string;
  country: string;
  ageRange: string;
  gender: string;
  whatsapp: string;
  email: string;
  location: string;
  
  // Step 2
  weight: number;
  height: number;
  prevAttempts: string;
  strategies: string[];
  
  // Step 3
  meds: string[];
  currentUse: boolean;
  sideEffects: string[];
  comorbidities: string[];
  exclusionCriteria: Record<string, boolean>;
  
  // Step 4
  weightGoal: string;
  coachingCommitment: boolean;
  remoteTracking: boolean;
  motivation: number;
  legalConfirmed: boolean;
  privacyAccepted: boolean;
  medicalDisclaimer: boolean;
}

export const initialData: EvaluationData = {
  fullName: '',
  country: '',
  ageRange: '',
  gender: '',
  whatsapp: '',
  email: '',
  location: '',
  weight: 0,
  height: 0,
  prevAttempts: '',
  strategies: [],
  meds: [],
  currentUse: false,
  sideEffects: [],
  comorbidities: [],
  exclusionCriteria: {},
  weightGoal: '',
  coachingCommitment: false,
  remoteTracking: false,
  motivation: 5,
  legalConfirmed: false,
  privacyAccepted: false,
  medicalDisclaimer: false
};
