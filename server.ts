import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Rescue Agent Triage Calculations
  app.post("/api/rescue", async (req, res) => {
    const { task, tone } = req.body;

    if (!task) {
      return res.status(400).json({ error: "Missing task parameter" });
    }

    const selectedTone = tone || "Manager";

    // Create a dynamic, high-quality, state-aware fallback generator
    // This ensures beautiful, tailored responses even if the API key is missing or offline
    const generateSmartFallback = (t: any, tn: string) => {
      const category = t.category || "Work";
      const title = t.title || "Task";
      const size = t.size || "M";
      const description = t.description || "";
      
      let scopeCut = "";
      if (category.toLowerCase() === "school") {
        if (description) {
          scopeCut = `- Streamline specific requirements for "${description}" to hit the immediate milestone.\n`;
        } else {
          scopeCut = `- De-scope advanced bibliography or appendix formatting for "${title}".\n`;
        }
        if (size === "L") {
          scopeCut += `- Draft only the core thesis sections (Introduction, 2 main arguments, and Conclusion) to secure passing grades first.\n- Postpone optional peer reviews or extra citations to reclaim valuable hours.`;
        } else {
          scopeCut += `- Focus on high-level summaries and key formulas instead of deep sub-point analyses.\n- Skip non-mandatory visual illustrations or extra proofreading cycles.`;
        }
      } else if (category.toLowerCase() === "work") {
        if (description) {
          scopeCut = `- Postpone advanced elements of "${description}" to keep core release parameters viable.\n`;
        } else {
          scopeCut = `- Postpone secondary testing, refactoring, or advanced edge-case handling for "${title}".\n`;
        }
        if (size === "L") {
          scopeCut += `- Deliver a robust MVP with core functionality only. Move secondary integrations or export options to Phase 2.\n- Simplify the user interface down to a single clean, high-impact workflow.`;
        } else {
          scopeCut += `- Skip secondary visual animations or cosmetic styling polish.\n- Deliver the primary deliverable first and defer minor feature adjustments to post-release.`;
        }
      } else {
        // Personal
        if (description) {
          scopeCut = `- Simplify plans for "${description}" down to the immediate high-priority parts.\n`;
        } else {
          scopeCut = `- Postpone comprehensive or luxurious elements of "${title}" to focus on the bare minimum required.\n`;
        }
        if (size === "L") {
          scopeCut += `- Break the project into smaller sub-tasks and execute only the first phase immediately.\n- Seek immediate assistance or use pre-made templates to reduce preparation overhead.`;
        } else {
          scopeCut += `- Streamline the task to a 15-minute quick-win version.\n- Lower non-essential standards for this cycle to clear the immediate deadline.`;
        }
      }

      let greeting = `Hi ${tn},`;
      if (tn === "Professor") greeting = `Dear Professor,`;
      else if (tn === "Friend") greeting = `Hey!`;
      else if (tn === "Client") greeting = `Dear Client,`;

      let body = "";
      if (tn === "Professor") {
        body = `I am writing to update you on my progress with "${title}". To ensure academic rigor and depth in the core sections, I am prioritizing the primary arguments of the project${description ? ` (focusing on the core aspect: ${description})` : ""}. I would appreciate the opportunity to discuss a brief 24-hour extension or present the core thesis on schedule while finalizing supplementary citations shortly after.`;
      } else if (tn === "Client") {
        body = `I want to provide a quick milestone update regarding "${title}". To maintain our commitment to quality, we are focusing our immediate efforts on delivering the core deliverables on schedule${description ? ` (specifically aligning on the fundamental parts of: ${description})` : ""}. We propose scheduling minor phase elements as a fast-follow update. Please let me know if this works for your schedule.`;
      } else if (tn === "Friend") {
        body = `Quick heads-up about "${title}". Things are getting a bit tight on my end, so I'm slimming down the plans${description ? ` for ${description}` : ""} to just focus on the main parts. Let's catch up soon, and I appreciate your understanding while I scramble to finish this!`;
      } else {
        // Manager
        body = `I am conducting a critical path review of our active pipeline. Due to a tight development window on "${title}", I recommend focusing our immediate efforts on the primary core deliverables to secure successful deployment${description ? ` (specifically prioritizing: ${description})` : ""}. Let's align on postponing non-critical scope extensions to preserve the scheduled launch window.`;
      }

      const subject = `Urgent Update: ${title} Feasibility Alert`;

      return {
        scopeCut,
        commsDraft: `Subject: ${subject}\n\n${greeting}\n\n${body}`
      };
    };

    // Check if GEMINI_API_KEY exists
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      console.warn("GEMINI_API_KEY is not configured or placeholder. Launching predictive local triage engine.");
      return res.json(generateSmartFallback(task, selectedTone));
    }

    const agentPrompt = `
      You are the tactical triage system for "Verity", an automated feasibility companion app.
      
      Context Parameters:
      - Task Title: "${task.title}"
      - Task Description/Details: "${task.description || "No specific details provided."}"
      - Operational Category: "${task.category}"
      - Task Complexity Size: "${task.size}"
      - Assigned Recipient Context: "${selectedTone}"
      
      Problem: This task has dropped below a critical deadline feasibility score of 40% and will fail without human intervention.
      
      Action Required: Generate a tactical scope cut plan and a customized professional communication draft tailored to the context. Make sure your proposals explicitly reference, cut, or adapt details/requirements specified in the Task Description to make the rescue plan highly customized, realistic, and actionable.
    `;

    try {
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      let response;
      try {
        response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: agentPrompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: {
                scopeCut: { 
                  type: "STRING", 
                  description: "A bulleted list of actual features, sub-tasks, or details that can be immediately cut or deferred for this specific task." 
                },
                commsDraft: { 
                  type: "STRING", 
                  description: "A professional message draft starting with 'Subject:', addressed to the specified tone recipient, requesting support/extension/scope adjustment." 
                }
              },
              required: ["scopeCut", "commsDraft"]
            }
          }
        });
      } catch (firstErr) {
        console.warn("gemini-2.5-flash model encountered high demand or failure. Retrying with gemini-1.5-flash as hot backup...", firstErr);
        response = await ai.models.generateContent({
          model: "gemini-1.5-flash",
          contents: agentPrompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: {
                scopeCut: { 
                  type: "STRING", 
                  description: "A bulleted list of actual features, sub-tasks, or details that can be immediately cut or deferred for this specific task." 
                },
                commsDraft: { 
                  type: "STRING", 
                  description: "A professional message draft starting with 'Subject:', addressed to the specified tone recipient, requesting support/extension/scope adjustment." 
                }
              },
              required: ["scopeCut", "commsDraft"]
            }
          }
        });
      }

      const rawText = response.text;
      if (!rawText) {
        throw new Error("Empty response from Gemini API");
      }

      const aiRescuePlan = JSON.parse(rawText.trim());
      return res.json(aiRescuePlan);
    } catch (error) {
      console.error("Gemini API Error, utilizing robust smart local generator:", error);
      return res.json(generateSmartFallback(task, selectedTone));
    }
  });

  // Serve Vite / static files
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
