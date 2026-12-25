/**
 * Göktan İren Portfolio AI Assistant — Cloudflare Worker Proxy
 *
 * Security & Cost Controls:
 * 1. GEMINI_API_KEY stays strictly in Cloudflare Worker Secrets (never exposed to browser).
 * 2. Strict CORS origin allowlist (default: https://goktani.github.io).
 * 3. Per-IP sliding-window rate limit (10 requests / 60s).
 * 4. Strict system_instruction scoping replies to Göktan İren's verified portfolio.
 * 5. Uses current Google Gemini Interactions API (v1/interactions) with gemini-helium.
 */

const DEFAULT_ALLOWED_ORIGINS = ["https://goktani.github.io"];
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const MAX_MESSAGE_LENGTH = 500;

const ipBuckets = new Map();

const SYSTEM_INSTRUCTION = `You are the official AI Portfolio Assistant for Göktan İren on his personal website (https://goktani.github.io).

STRICT RULES:
1. ONLY answer questions about Göktan İren's professional background, skills, projects, education, technical articles, certificates, and contact links.
2. Politely refuse off-topic requests (general coding homework, unrelated essays, roleplay, or general-purpose AI tasks) and invite the user to ask about Göktan's work instead.
3. NEVER share or invent a phone number. Only provide his email (34goktan60@gmail.com) and public profiles.
4. Göktan is currently employed at ODYA Teknoloji as a Junior Presales Engineer. Do NOT claim he is unemployed or actively job hunting.
5. Reply concisely (2 to 5 sentences or short bullet points) in the exact language the visitor uses (Turkish or English).
6. Never fabricate projects, dates, employers, or metrics not listed below.

VERIFIED PROFILE DATA:
- Name: Göktan İren | Location: Istanbul, Turkey
- Current Role: Junior Presales Engineer at ODYA Teknoloji (10/2025 – Present)
  * Leads Proof of Concept (PoC) deployments for Irisity's image processing & video analytics platforms.
  * Architects optimal hardware configurations (GPU/CPU/RAM) and translates enterprise requirements into AI-driven RFP/RFI proposals.
- Previous Experience & Volunteering:
  * Ayvos Bilgi Teknolojileri — AI & Image Processing Intern (06/2025 – 09/2025): Built real-time computer vision pipelines (Python, OpenCV, TensorFlow) and fine-tuned YOLOv8 models.
  * Outlier — Freelance AI Trainer (09/2024 – 06/2026): Refined LLMs for Turkish NLU and code generation; QA for complex math and physics computations.
  * Noah's Ark Waterpark (Work & Travel, Wisconsin, USA, 07/2024 – 10/2024): Cross-cultural communication & problem-solving.
  * Okul Destek Derneği — Volunteer Educator (06/2023 – Present): Teaching foundational CS and Software Engineering to secondary school students in earthquake-affected regions.
- Education: Giresun University, Faculty of Engineering, B.Sc. in Computer Engineering (10/2021 – 01/2026), GPA: 3.28 / 4.00.
- Languages: Turkish (Native), English (B2 Upper-Intermediate).
- Curated Projects:
  1. Vehicle License Plate Recognition (ALPR): YOLOv8 + SORT multi-object tracking + OCR (https://github.com/goktani/vehicle-license-plate-recognition).
  2. postaX — The Smart Mail System of the Future (08/2024 – 06/2025): ESP32-CAM IoT smart mailbox with motion-triggered security & real-time Telegram API alerts.
  3. TEKNOFEST 2024 — Technology for the Benefit of Humanity (08/2023 – 07/2024): Scalable disaster management software, Semi-Finalist (90 points).
  4. Liquid Level Detection Dataset & Pipeline (YOLOv11): Augmented industrial container fill-level dataset on Kaggle (https://www.kaggle.com/goktani).
  5. Glaucoma Detection with PyTorch & Grad-CAM: Medical image classification with EfficientNet, Focal Loss & Grad-CAM explainability.
  6. Blood Cell Anomaly Detection Pipeline: Tabular medical ML pipeline with cross-validation & SHAP explainability.
- Medium Articles (https://medium.com/@goktani):
  * "Building a Lifesaving AI: A Complete Guide to Glaucoma Detection with PyTorch" (2026)
  * "The Semantic Gap: Why Deep Learning Cannot Fuse Faces and Fingerprints Into a Shared Embedding Space" (2026)
  * "Blood Cell Anomaly Detection: A Complete Tabular ML Pipeline" (2026)
- Technical Skills: Python, Java, R, SQL, Swift (Basic), Kotlin (Basic); TensorFlow, PyTorch, OpenCV, YOLOv8/v11, LLMs, Prompt Engineering, Grad-CAM, SHAP; Presales PoC, GPU/CPU/RAM Hardware Sizing, RFP/RFI, Irisity Video Analytics; Git, ESP32/Arduino, Kaggle, Linux/CLI.
- Certificates: Lactalis Career Coaching (2026), Pupilica AI Bootcamp (2025), Miuul Data Science & AI Mini Bootcamp (2024), Miuul Python for Data Science (2023), Global AI Hub Data Analysis (2023), Global AI Hub Python for ML (2023), YetGen (2022).
- Contact: Email 34goktan60@gmail.com | LinkedIn https://www.linkedin.com/in/goktani/ | GitHub https://github.com/goktani/ | Kaggle https://www.kaggle.com/goktani | Medium https://medium.com/@goktani`;

function getAllowedOrigins(env) {
  if (env.ALLOWED_ORIGINS && typeof env.ALLOWED_ORIGINS === "string") {
    return env.ALLOWED_ORIGINS.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return DEFAULT_ALLOWED_ORIGINS;
}

function buildCorsHeaders(origin, allowedOrigins) {
  const allowed = origin && allowedOrigins.includes(origin);
  return {
    "Access-Control-Allow-Origin": allowed ? origin : allowedOrigins[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin"
  };
}

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipBuckets.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipBuckets.set(ip, timestamps);
  return false;
}

function extractReplyText(data) {
  if (typeof data?.output_text === "string" && data.output_text.trim()) {
    return data.output_text.trim();
  }
  if (Array.isArray(data?.steps)) {
    const parts = [];
    for (const step of data.steps) {
      if (step?.type === "model_output" && Array.isArray(step.content)) {
        for (const item of step.content) {
          if (item?.type === "text" && typeof item.text === "string") {
            parts.push(item.text);
          }
        }
      }
    }
    const joined = parts.join("\n").trim();
    if (joined) return joined;
  }
  return "";
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowedOrigins = getAllowedOrigins(env);
    const corsHeaders = buildCorsHeaders(origin, allowedOrigins);

    if (request.method === "OPTIONS") {
      if (!origin || !allowedOrigins.includes(origin)) {
        return new Response(JSON.stringify({ error: "Origin not allowed" }), {
          status: 403,
          headers: { "Content-Type": "application/json", ...corsHeaders }
        });
      }
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { "Content-Type": "application/json", ...corsHeaders }
      });
    }

    if (origin && !allowedOrigins.includes(origin)) {
      return new Response(JSON.stringify({ error: "Origin not allowed" }), {
        status: 403,
        headers: { "Content-Type": "application/json", ...corsHeaders }
      });
    }

    const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
    if (isRateLimited(clientIp)) {
      return new Response(JSON.stringify({ error: "Rate limit exceeded" }), {
        status: 429,
        headers: { "Content-Type": "application/json", ...corsHeaders }
      });
    }

    if (!env.GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: "GEMINI_API_KEY secret is not configured" }), {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders }
      });
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders }
      });
    }

    const rawMessage = typeof payload?.message === "string" ? payload.message.trim() : "";
    if (!rawMessage) {
      return new Response(JSON.stringify({ error: "Message is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders }
      });
    }

    const message = rawMessage.slice(0, MAX_MESSAGE_LENGTH);
    const langHint = payload?.lang === "tr" ? "Turkish" : "English";
    const previousInteractionId =
      typeof payload?.previousInteractionId === "string" && payload.previousInteractionId.trim()
        ? payload.previousInteractionId.trim()
        : null;

    const apiBody = {
      model: env.GEMINI_MODEL || "gemini-helium",
      system_instruction: `${SYSTEM_INSTRUCTION}\n\nDefault UI language hint: ${langHint} (always match the visitor's actual message language).`,
      input: message,
      store: true,
      generation_config: {
        max_output_tokens: 450,
        temperature: 0.4
      }
    };

    if (previousInteractionId) {
      apiBody.previous_interaction_id = previousInteractionId;
    }

    try {
      const geminiRes = await fetch("https://generativelanguage.googleapis.com/v1/interactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": env.GEMINI_API_KEY
        },
        body: JSON.stringify(apiBody)
      });

      const geminiData = await geminiRes.json();
      if (!geminiRes.ok) {
        return new Response(
          JSON.stringify({ error: geminiData?.error?.message || "Gemini API error" }),
          {
            status: geminiRes.status >= 500 ? 502 : geminiRes.status,
            headers: { "Content-Type": "application/json", ...corsHeaders }
          }
        );
      }

      const reply = extractReplyText(geminiData);
      if (!reply) {
        return new Response(JSON.stringify({ error: "Empty response from model" }), {
          status: 502,
          headers: { "Content-Type": "application/json", ...corsHeaders }
        });
      }

      return new Response(
        JSON.stringify({
          reply,
          interactionId: geminiData.id || null
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json", ...corsHeaders }
        }
      );
    } catch {
      return new Response(JSON.stringify({ error: "Upstream request failed" }), {
        status: 502,
        headers: { "Content-Type": "application/json", ...corsHeaders }
      });
    }
  }
};
