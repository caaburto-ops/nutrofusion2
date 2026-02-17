
import { EvaluationData } from "../types";

/**
 * CONFIGURACIÓN DE GOOGLE SHEETS
 * La URL ha sido actualizada con el endpoint de Apps Script proporcionado.
 */
const GOOGLE_SHEET_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbycWuKP9qtLQju1wnipBupEGsQKDKwYlcV3cAdu-4W8OuIuD_LfWafxWHWhmhdzoBWaQg/exec";

export const submitToGoogleSheet = async (data: EvaluationData, bmi: number) => {
  // Verificación de seguridad por si la URL volviera a estar vacía
  if (!GOOGLE_SHEET_WEBAPP_URL || GOOGLE_SHEET_WEBAPP_URL.includes("TU_URL")) {
    console.group("🚀 Simulación de Envío");
    console.log("Datos:", { ...data, bmi: bmi.toFixed(2) });
    console.groupEnd();
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true;
  }

  try {
    // Usamos fetch con modo 'no-cors' ya que las Web Apps de Google Script 
    // no devuelven cabeceras CORS estándar en las redirecciones, pero el dato llega igual.
    await fetch(GOOGLE_SHEET_WEBAPP_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fullName: data.fullName,
        country: data.country,
        email: data.email,
        whatsapp: data.whatsapp,
        ageRange: data.ageRange,
        gender: data.gender,
        weight: data.weight,
        height: data.height,
        bmi: bmi.toFixed(2),
        comorbidities: data.comorbidities,
        weightGoal: data.weightGoal,
        motivation: data.motivation,
        timestamp: new Date().toISOString()
      }),
    });
    
    console.log("✅ Datos enviados a Google Sheets correctamente.");
    return true;
  } catch (error) {
    console.error("❌ Error crítico al enviar a Google Sheets:", error);
    return false;
  }
};
