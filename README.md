<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Verity-Feasibility-Engine

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/77bd400e-d1b3-4083-b597-c9ff607529ec


Live Demo - https://verity-608250828898.asia-southeast1.run.app

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

# VERITY // Predictive Feasibility Engine

## 1. Selected Problem Statement
**Last-Minute Life Saver** — Build an AI-powered productivity companion that proactively helps users plan, prioritize, and complete tasks before deadlines are missed.

---

## 2. Solution Overview
Most productivity tools fail because they are passive task logs—they show a timeline once, but never alarm the user when that timeline has secretly become mathematically impossible. 

**Verity** shifts the paradigm from *task collection* to *autonomous triage*. It continuously tracks a user's task velocity against the remaining timeline budget using an auditable calculation matrix. The moment a task’s live feasibility drops below a 40% danger threshold, it unlocks a proactive agentic loop. 

Instead of just nagging the user with empty notifications, Verity's interface steps forward to generate real, contextual, editable artifacts: a minimum viable "scope-cut" version of the task and a tone-matched communication message to request an extension or help—all ready to execute via a single click.

---

## 3. Key Features

* **Continuous Feasibility Risk Engine ($100 - \text{Risk}$):** A fully transparent, mathematical formula scoring real-time pace deficits (time elapsed vs. logged progress), task complexity weights, and historical user category completion records.
* **Contextual AI Prompting Input:** A dedicated task description input field enabling users to outline exact roadblocks, operational context, or project layers, giving the AI agent full clarity into the problem space.
* **Dynamic Time-Machine Simulator:** An embedded virtual clock control allowing hackathon evaluators to manually fast-forward time to audit the engine's real-time risk triage and automated border color updates instantly.
* **One-Tap Intervention Hub:** High-contrast tactical pop-up cards containing dynamically generated, completely editable AI solutions linked directly to browser mail clients via `mailto:` deep-linking.

---

## 4. Technologies Used

* **Frontend Design System:** Semantic HTML5, CSS3 Custom Properties (configured in a minimalist premium cream-and-black palette: `#e7e1d3` / `#111111`).
* **Logic Engine & State Management:** Vanilla Asynchronous JavaScript (ES6 Modules).
* **Version Control:** Git & GitHub.
* **Cloud Infrastructure:** Google Cloud Platform (GCP).

---

## 5. Google Technologies Utilized

* **Google Gemini API (`gemini-1.5-flash` / `gemini-2.5-flash`):** Used server-side to digest specific task metrics and custom descriptions. The API utilizes structured JSON schemas (`responseMimeType: "application/json"`) to ensure clean, structured data objects are delivered back to the UI without loose formatting.
* **Google AI Studio Build Mode:** Utilized as the rapid prototyping workspace to manage app logic, prompt engineering templates, and environment variables natively in a browser environment.
* **Google Cloud Run (Starter Tier):** Used to compile the application files natively into a containerized, live production URL managed securely directly through Google AI Studio's cloud pipeline.


💡 Problem It Solves:
Most traditional productivity tools operate passively—they simply log tasks and deadlines without warning the user when a plan has mathematically slipped into being impossible. Verity actively solves this by shifting from a rigid task manager to a dynamic "feasibility engine." It continuously analyzes a user's logged progress percentage against the time remaining using a transparent, auditable risk formula. The moment a task drops into a critical danger threshold (<40%), the application moves past standard nagging notifications; it proactively uses generative AI to execute real-time triage by offering immediate, editable scope-cut solutions and tone-matched email extension drafts to prevent missed deadlines before they happen.

🛠️ Challenges Faced:
CORS & Real-Time API Key Constraints: Encountered initial browser security blocks (CORS) when attempting direct frontend API requests to Google's server architecture via the newer, upgraded Google AI Studio secure key strings (the authentication key format starting with the AQ. prefix).

Google AI Studio Dynamic Alignment: Navigating Google AI Studio's Build Mode interface as a beginner to ensure that code generated natively inside the browser environment cleanly aligned with our structural modular local files (index.html, style.css, app.js).

API Demand Fluctuations (503 Errors): Managed temporary server-side traffic bottlenecks (503 Unavailable responses) caused by high regional demand on the Gemini model endpoints during the hackathon workspace rush, requiring the design of structured local code try-catch block fallbacks.
