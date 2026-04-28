"use server";

import { GoogleGenAI } from "@google/genai";

/* ═══════════════════════════════════════════════════════════════════════════
   Server Action: draftEmail
   Sends contact details + AI Notes to Gemini to generate a follow-up email.
   Runs server-side only — API key is never exposed to the client.
   ═══════════════════════════════════════════════════════════════════════════ */

export interface DraftEmailInput {
  name: string;
  company: string;
  aiNotes: string;
}

export interface DraftEmailResult {
  success: boolean;
  email?: string;
  error?: string;
}

export async function draftEmail(
  input: DraftEmailInput
): Promise<DraftEmailResult> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return {
      success: false,
      error:
        "Gemini API key is not configured. Please set GEMINI_API_KEY in your .env.local file.",
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `Write a short, warm, professional follow-up email from me to ${input.name} at ${input.company}. Reference this context: ${input.aiNotes}. Keep it under 100 words. Return ONLY the email body text, no subject line, no markdown.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      config: {
        temperature: 0.7,
        maxOutputTokens: 512,
      },
    });

    const text = response.text;
    if (!text) {
      return { success: false, error: "Gemini returned an empty response." };
    }

    // Clean any accidental markdown formatting
    let cleanText = text.trim();
    if (cleanText.startsWith("```")) {
      cleanText = cleanText
        .replace(/^```(?:\w+)?\s*/, "")
        .replace(/\s*```$/, "");
    }

    return { success: true, email: cleanText };
  } catch (err) {
    console.error("[draftEmail] Error:", err);

    const message =
      err instanceof Error
        ? err.message
        : "Unknown error during email generation";

    return { success: false, error: message };
  }
}
