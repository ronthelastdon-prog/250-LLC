import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini AI
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("GoogleGenAI initialized successfully on the server.");
  } catch (err) {
    console.error("Failed to initialize GoogleGenAI:", err);
  }
} else {
  console.log("No GEMINI_API_KEY detected. Using high-fidelity local narrative fallback.");
}

// Fallback narrative map (maximum 40 words, Bloomberg style)
const FALLBACK_NARRATIVES: Record<string, string> = {
  "new-york": "New York is operating primarily as a global finance and services hub today, supported by strong commuter activity, tourism, and financial market participation.",
  "chicago": "Chicago is functioning today as a high-volume derivatives trade and continental logistics corridor, driven by heavy agricultural futures volume and Metra commuter flow.",
  "los-angeles": "Los Angeles is functioning as a West Coast trans-pacific shipping and entertainment media hub, powered by Port of LA throughput and major tech negotiations.",
  "houston": "Houston is operating as a global energy and industrial logistics center, characterized by high container shipping draft rates and active medical research scaling.",
  "miami": "Miami is functioning as a financial gateway and luxury tourism hub, powered by high venture capital activities in Brickell and passenger processing at Port Miami."
};

// API Endpoint for Narrative
app.post("/api/narrative", async (req, res) => {
  const { cityId, cityName, activities, headlines } = req.body;
  if (!cityId) {
    return res.status(400).json({ error: "City ID is required" });
  }

  if (ai) {
    try {
      const prompt = `Generate a single narrative story explaining how this city is functioning today:
City: ${cityName}
Today's activities:
${activities ? activities.map((a: string) => `- ${a}`).join("\n") : "Standard activities"}
Recent Headlines:
${headlines ? headlines.map((h: any) => `- ${h.title}`).join("\n") : "Standard headlines"}

Instructions:
1. Explain how the city functions today (focus on economics, transport/transit, key events, and strategic position) in a clean, Bloomberg Terminal or intelligence briefing style.
2. The response must be a single, cohesive paragraph.
3. Limit the narrative to a maximum of 40 words. This is a strict constraint.
4. Do not include any greeting, introduction, formatting, markdown bold asterisks, or extra text. Output only the raw narrative.
5. Keep it objective, professional, and serious. No exclamation marks.

Example: "New York is operating primarily as a global finance and services hub today, supported by strong commuter activity, tourism, and financial market participation."`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          temperature: 0.5,
        }
      });

      const generatedText = response.text?.trim();
      if (generatedText) {
        // Enforce word limit (max 40 words)
        const words = generatedText.split(/\s+/);
        let finalOutput = generatedText;
        if (words.length > 40) {
          finalOutput = words.slice(0, 40).join(" ") + ".";
        }
        // Remove markdown formatting like leading quotes or trailing dots
        finalOutput = finalOutput.replace(/^["']|["']$/g, "").trim();
        return res.json({ narrative: finalOutput, source: "gemini" });
      }
    } catch (err) {
      console.error("Gemini Generation failed, falling back to static database:", err);
    }
  }

  // Fallback
  const fallback = FALLBACK_NARRATIVES[cityId] || FALLBACK_NARRATIVES["new-york"];
  return res.json({ narrative: fallback, source: "fallback" });
});

// Vite middleware / Static Serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
