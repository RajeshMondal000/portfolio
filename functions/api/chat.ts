
import { buildSystemInstruction } from "./_knowledge";

interface Env {
  GEMINI_API_KEY?: string;
  GEMINI_MODEL?: string;
  GROQ_API_KEY?: string;
  GROQ_MODEL?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

interface ProviderErrorResponse {
  error?: {
    message?: string;
  };
}

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
    finishReason?: string;
  }>;
}

interface GroqResponse {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
}

const GEMINI_TIMEOUT_MS = 15_000;
const GROQ_TIMEOUT_MS = 12_000;

const GEMINI_DEFAULT_MODEL = "gemini-3.1-flash-lite-preview";
const GROQ_DEFAULT_MODEL = "openai/gpt-oss-20b";

const normalizeAnswer = (answer: string) =>
  answer
    .split(/\r?\n/)
    .map((line) =>
      line
        .replace(/^\s*[*-]\s+/, "")
        .replace(/^\s*\d+[.)]\s+/, "")
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .replace(/`([^`]*)`/g, "$1")
        .trimEnd(),
    )
    .join("\n")
    .trim();

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });

/**
 * Performs a JSON request with an explicit timeout.
 * The timer remains active while the response body is being read.
 */
async function fetchJson<T>(
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<T> {
  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeoutMs);

  try {
    const response = await fetch(url, {
      ...init,
      signal: controller.signal,
    });

    const raw = await response.text();

    let data: unknown;

    try {
      data = raw ? JSON.parse(raw) : {};
    } catch {
      throw new Error(
        `Provider returned an invalid JSON response (HTTP ${response.status}).`,
      );
    }

    if (!response.ok) {
      const providerError = data as ProviderErrorResponse;

      throw new Error(
        providerError.error?.message ||
        `Provider request failed with HTTP ${response.status}.`,
      );
    }

    return data as T;
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error(`Request timed out after ${timeoutMs}ms.`, {
        cause: error,
      });
    }

    throw error instanceof Error
      ? error
      : new Error("Unknown provider request error.", { cause: error });
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Extracts text and rejects empty model responses.
 */
function requireAnswer(answer: string | undefined | null): string {
  const normalized = normalizeAnswer(answer || "");

  if (!normalized) {
    throw new Error("The model returned an empty response.");
  }

  return normalized;
}

/**
 * Primary provider: Google Gemini.
 */
async function callGemini(
  message: string,
  env: Env,
  systemInstruction: string,
): Promise<string> {
  if (!env.GEMINI_API_KEY) {
    throw new Error("Gemini API key is not configured.");
  }

  const model = env.GEMINI_MODEL || GEMINI_DEFAULT_MODEL;

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/` +
    `${encodeURIComponent(model)}:generateContent`;

  const data = await fetchJson<GeminiResponse>(
    url,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemInstruction }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: message }],
          },
        ],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 1200,
        },
      }),
    },
    GEMINI_TIMEOUT_MS,
  );

  const answer = data.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || "")
    .join("");

  return requireAnswer(answer);
}

/**
 * Fallback provider: Groq GPT-OSS 20B.
 */
async function callGroq(
  message: string,
  env: Env,
  systemInstruction: string,
): Promise<string> {
  if (!env.GROQ_API_KEY) {
    throw new Error("Groq API key is not configured.");
  }

  const model = env.GROQ_MODEL || GROQ_DEFAULT_MODEL;

  const data = await fetchJson<GroqResponse>(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.GROQ_API_KEY}`,
      },

      body: JSON.stringify({
        model,

        // GPT-OSS should receive the instructions as part
        // of the user message for this integration.
        messages: [
          {
            role: "user",
            content: `${systemInstruction}

VISITOR QUESTION:
${message}

Return only the final answer intended for the visitor.`,
          },
        ],

        temperature: 0.4,

        // Increased from 512 to accommodate complete answers.
        max_completion_tokens: 1200,

        // Keep reasoning private.
        reasoning_effort: "low",
        include_reasoning: false,

        stream: false,
      }),

    },
    GROQ_TIMEOUT_MS,
  );

  const answer = data.choices?.[0]?.message?.content;

  return requireAnswer(answer);
}

/**
 * Main chatbot endpoint.
 */
export const onRequestPost = async ({
  request,
  env,
}: PagesContext) => {
  let message: unknown;

  // Validate request body.
  try {
    const body = (await request.json()) as {
      message?: unknown;
    };

    message = body.message;
  } catch {
    return json({ error: "Send a valid JSON request." }, 400);
  }

  if (typeof message !== "string" || !message.trim()) {
    return json(
      { error: "Enter a question before sending." },
      400,
    );
  }

  const userMessage = message.trim();

  if (userMessage.length > 1_000) {
    return json(
      { error: "Please keep questions under 1,000 characters." },
      400,
    );
  }

  // Make sure at least one provider is configured.
  if (!env.GEMINI_API_KEY && !env.GROQ_API_KEY) {
    console.error("[Chatbot] No AI provider API keys configured.");

    return json(
      { error: "The chatbot is not configured yet." },
      503,
    );
  }
  // Generate current portfolio knowledge for this request.
  const systemInstruction = buildSystemInstruction();

  // ---------------------------------------------------------
  // 1. PRIMARY: gemini-3.1-flash-lite-preview
  // ---------------------------------------------------------

  if (env.GEMINI_API_KEY) {
    try {
      const answer = await callGemini(
        userMessage,
        env,
        systemInstruction,
      );

      console.log("[Chatbot] Answer generated by Google Gemini.");

      return json({ answer });
    } catch (error) {
      console.error(
        "[Chatbot] Primary provider (Gemini) failed:",
        error instanceof Error ? error.message : String(error),
      );
    }
  }

  // ---------------------------------------------------------
  // 2. FALLBACK: GROQ
  // ---------------------------------------------------------

  if (env.GROQ_API_KEY) {
    try {
      const answer = await callGroq(
        userMessage,
        env,
        systemInstruction,
      );

      console.log("[Chatbot] Answer generated by Groq fallback.");

      return json({ answer });
    } catch (error) {
      console.error(
        "[Chatbot] Fallback provider (Groq) failed:",
        error instanceof Error ? error.message : String(error),
      );
    }
  }

  // ---------------------------------------------------------
  // 3. BOTH PROVIDERS FAILED
  // ---------------------------------------------------------

  console.error("[Chatbot] All configured AI providers failed.");

  return json(
    {
      error:
        "The AI assistant is temporarily unavailable. Please try again in a moment.",
    },
    503,
  );
};
