
import { GoogleGenAI } from "@google/genai";
import { EvaluationData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getHealthSummary = async (data: EvaluationData, bmi: number) => {
  const prompt = `
    Basado en la siguiente evaluación médica de Nutrofusion Labs, proporciona un resumen motivacional y profesional de 2-3 párrafos sobre su elegibilidad y próximos pasos.
    
    Datos del paciente:
    - IMC: ${bmi.toFixed(1)}
    - Comorbilidades: ${data.comorbidities.join(', ') || 'Ninguna'}
    - Motivación: ${data.motivation}/10
    - Meta: Bajar ${data.weightGoal} kg
    
    Instrucciones:
    - Sé alentador pero clínico.
    - Menciona que el IMC de ${bmi.toFixed(1)} indica ${bmi >= 30 ? 'Obesidad' : bmi >= 25 ? 'Sobrepeso' : 'un rango saludable'}.
    - Habla sobre la importancia del seguimiento personalizado.
    - El tono debe ser el de un asesor de salud experto de Nutrofusion Labs.
    - Usa español de España/Latinoamérica neutral.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Tu perfil ha sido recibido. Un asesor médico revisará tus datos para confirmar tu plan personalizado.";
  }
};
