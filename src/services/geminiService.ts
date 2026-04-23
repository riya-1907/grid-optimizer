/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getDashboardInsights(data: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        Analyze the following energy and water consumption data for a commercial building:
        ${JSON.stringify(data)}
        
        Provide a brief, human-readable summary of anomalies, potential savings, and optimization tips.
        Format the response as JSON with keys: 'summary', 'anomalies' (array), 'recommendations' (array of {action, impact}).
      `,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return null;
  }
}

export async function chatWithAssistant(history: { role: string; parts: { text: string }[] }[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: history,
      config: {
        systemInstruction: "You are a Grid Optimization Specialist. Provide concise technical responses about building efficiency, energy savings, and water conservation.",
      }
    });

    return response.text || "I'm sorry, I'm having trouble connecting to my cognitive systems right now.";
  } catch (error) {
    console.error("Chat Error:", error);
    return "I'm sorry, I'm having trouble connecting to my cognitive systems right now.";
  }
}
