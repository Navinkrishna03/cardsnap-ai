"use server";

import { GoogleGenAI } from "@google/genai";

/* ═══════════════════════════════════════════════════════════════════════════
   Server Action: processCard
   Sends a captured business card image to Gemini Vision for OCR extraction.
   Runs server-side only — API key is never exposed to the client.
   ═══════════════════════════════════════════════════════════════════════════ */

export interface ExtractedCard {
  Name: string;
  Title: string;
  Company: string;
  Email: string;
  Phone: string;
}

export interface ProcessCardResult {
  success: boolean;
  data?: ExtractedCard;
  error?: string;
}

const SYSTEM_PROMPT =
  "You are a business card OCR system. Extract the Name, Title, Company, Email, and Phone number from this image. Return ONLY a valid JSON object with those keys. Do not return markdown formatting.";

export async function processCard(
  base64Image: string
): Promise<ProcessCardResult> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return {
      success: false,
      error:
        "Gemini API key is not configured. Please set GEMINI_API_KEY in your .env.local file.",
    };
  }

  try {
    // Strip data URL prefix if present (e.g. "data:image/jpeg;base64,")
    const cleanBase64 = base64Image.includes(",")
      ? base64Image.split(",")[1]
      : base64Image;

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [
        {
          role: "user",
          parts: [
            { text: SYSTEM_PROMPT },
            {
              inlineData: {
                data: cleanBase64,
                mimeType: "image/jpeg",
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
        temperature: 0.1,
        maxOutputTokens: 512,
      },
    });

    const text = response.text;
    if (!text) {
      return { success: false, error: "Gemini returned an empty response." };
    }

    // Parse the JSON response — handle possible markdown code fences
    let jsonStr = text.trim();
    if (jsonStr.startsWith("```")) {
      jsonStr = jsonStr
        .replace(/^```(?:json)?\s*/, "")
        .replace(/\s*```$/, "");
    }

    const parsed: ExtractedCard = JSON.parse(jsonStr);

    // Validate required fields exist (even if empty)
    const validated: ExtractedCard = {
      Name: parsed.Name || "",
      Title: parsed.Title || "",
      Company: parsed.Company || "",
      Email: parsed.Email || "",
      Phone: parsed.Phone || "",
    };

    return { success: true, data: validated };
  } catch (err) {
    console.error("[processCard] Error:", err);

    const message =
      err instanceof Error ? err.message : "Unknown error during card processing";

    return { success: false, error: message };
  }
}
