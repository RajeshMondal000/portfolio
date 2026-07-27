import { systemInstruction } from "./_knowledge";

interface Env {
  GEMINI_API_KEY: string;
  GEMINI_MODEL?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  error?: {
    message?: string;
  };
}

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

export const onRequestPost = async ({ request, env }: PagesContext) => {
  let message: unknown;

  try {
    ({ message } = await request.json());
  } catch {
    return json({ error: "Send a valid JSON request." }, 400);
  }

  if (typeof message !== "string" || !message.trim()) {
    return json({ error: "Enter a question before sending." }, 400);
  }

  if (message.length > 1_000) {
    return json({ error: "Please keep questions under 1,000 characters." }, 400);
  }

  if (!env.GEMINI_API_KEY) {
    return json({ error: "The chatbot is not configured yet." }, 503);
  }

  const model = env.GEMINI_MODEL || "gemini-3.6-flash";
  const geminiResponse = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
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
        contents: [{
          role: "user",
          parts: [{ text: message.trim() }],
        }],
      }),
    },
  );

  const data = (await geminiResponse.json()) as GeminiResponse;

  if (!geminiResponse.ok) {
    return json(
      { error: data.error?.message || "The chatbot could not answer right now." },
      502,
    );
  }

  const answer = data.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || "")
    .join("")
    .trim();

  if (!answer) {
    return json({ error: "The chatbot did not return an answer. Please try again." }, 502);
  }

  return json({ answer: normalizeAnswer(answer) });
};
