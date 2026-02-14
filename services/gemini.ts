
import { GoogleGenAI } from "@google/genai";

export const getDiagnosticHelp = async (symptoms: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `As a medical professional assistant, provide a preliminary analysis for the following symptoms: "${symptoms}". 
      Disclaimer: This is for educational purposes and not a substitute for professional medical advice.
      Suggest: 
      1. Possible condition/category.
      2. Recommended specialist department.
      3. Urgency level (Low, Medium, High).
      Format as a clean readable summary.`,
      config: {
        systemInstruction: "You are a professional medical triage assistant for a hospital management system. Be precise, cautious, and empathetic. Always include a clear medical disclaimer.",
        temperature: 0.2,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Failed to get AI assistance. Please ensure the API key is configured correctly.";
  }
};

export const summarizeMedicalRecord = async (record: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Summarize this medical record into a patient-friendly 2-sentence summary: "${record}"`,
      config: {
        systemInstruction: "You summarize complex medical jargon into simple terms for patients.",
        temperature: 0.1,
      }
    });
    return response.text;
  } catch (error) {
    return "Could not summarize record.";
  }
};

export const simulateDoctorResponse = async (patientMessage: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Patient says: "${patientMessage}"`,
      config: {
        systemInstruction: "You are Dr. Rajesh Gupta, a senior General Physician in Bhopal. Respond to your patient in a helpful, professional, and reassuring manner. Use Hindi-mixed English (Hinglish) or pure Hindi where appropriate for a friendly touch. Keep it brief (under 30 words).",
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    return "नमस्ते, मैं अभी व्यस्त हूँ। कृपया थोड़ी देर बाद प्रयास करें या आपातकाल में 108 पर कॉल करें।";
  }
};
