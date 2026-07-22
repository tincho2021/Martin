import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client on server side safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check route
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Telemetry Audit & Advisory Endpoint
app.post("/api/ai/audit", async (req, res) => {
  try {
    const { stationData, userQuestion } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.status(503).json({
        error: "GEMINI_API_KEY no configurada en el servidor.",
        fallback: "Modo simulado activo. Configure la clave de API en Settings > Secrets para auditoría en tiempo real con IA.",
      });
    }

    const systemInstruction = `
Eres PumpBot IA, el Copiloto Especializado en Telemedición de Tanques (ATG), Control de Surtidores y Auditoría de Combustible de PUMP.TEC.
Inspirado en los estándares industriales de Desitec (telemedición de precisión magnetostrictiva, detección de infiltración de agua, reconciliación estadística SIR, Res. 1102/404) y Pump Control (cabezales de surtidor, RFID Identifleet, controlador universal, surtidores industriales).

Tu misión es brindar diagnósticos técnicos ultra-precisos, auditorías de pérdidas de combustible, detección de mermas/fugas, consejos de calibración y sugerencias de equipamiento en español profesional y directo.

Responde con estructura clara en formato Markdown con:
1. 🔍 **Diagnóstico de Telemetría**
2. ⚠️ **Alertas & Riesgos Identificados**
3. 💡 **Recomendación Técnica PUMP.TEC** (Equipos sugeridos de telemedición ATG o controladores de surtidor)
4. 📋 **Pasos de Acción Inmediata**
`;

    const prompt = `
DATOS DE LA ESTACIÓN O CONSULTA DEL USUARIO:
- Pregunta/Escenario: ${userQuestion || "Realizar auditoría general de la estación"}
- Datos de Tanques y Surtidores: ${JSON.stringify(stationData || {})}

Realiza un análisis profesional exhaustivo.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return res.json({
      analysis: response.text,
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    console.error("Error in /api/ai/audit:", err);
    return res.status(500).json({
      error: "Error procesando la auditoría con IA",
      details: err.message,
    });
  }
});

// Interactive AI Telemetry Assistant Chat
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.status(503).json({
        error: "GEMINI_API_KEY no configurada.",
        reply: "Hola, soy PumpBot IA de PUMP.TEC. La API key de Gemini aún no está activa en las variables de entorno, pero puedo responder tus dudas generales sobre telemedición de tanques (ATG) y control de surtidores.",
      });
    }

    const formattedContents = messages.map((m: { role: string; content: string }) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    const systemInstruction = `
Eres el Ingeniero Consultor Senior de PUMP.TEC. Conoces en profundidad:
- Consolas de telemedición magnetostrictivas (medición de combustible, temperatura, densidad y nivel de agua libre).
- Controladores de surtidores multimarca (Gilbarco, Wayne, Tokheim, Bennett, Tatsuno).
- Sistemas de identificación de flotas RFID (Identifleet) y dispensadores para minería/agronomía.
- Normativas ambientales y de la Secretaría de Energía (Res. 1102 / Res. 404) para control de fugas y calibración.

Mantén un tono ejecutivo, técnico, confiable y servicial. Responde en español de manera concisa y clara.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
      },
    });

    return res.json({
      reply: response.text,
    });
  } catch (err: any) {
    console.error("Error in /api/ai/chat:", err);
    return res.status(500).json({
      error: "Error en la consulta al asistente de IA",
      details: err.message,
    });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PetroControl Enterprise Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
