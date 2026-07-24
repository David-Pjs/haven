export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content:
    | string
    | Array<
        | { type: "text"; text: string }
        | { type: "image_url"; image_url: { url: string } }
      >;
};

type GemmaProvider = "openrouter" | "ollama_cloud" | "ollama_local" | "google_ai_studio";

function getProvider(): GemmaProvider {
  const provider = process.env.GEMMA_PROVIDER as GemmaProvider | undefined;
  return provider ?? "openrouter";
}

export async function gemmaChat(
  messages: ChatMessage[],
  options?: { temperature?: number },
): Promise<string> {
  const provider = getProvider();
  const temperature = options?.temperature;

  if (provider === "openrouter") {
    try {
      return await withRetries(() => chatOpenRouter(messages, temperature), 2);
    } catch (error) {
      console.error("OpenRouter failed after retries, falling back to local Ollama", error);
      return chatOllama(messages, false, temperature);
    }
  }
  if (provider === "google_ai_studio") return chatGoogleAiStudio(messages, temperature);
  if (provider === "ollama_cloud") return chatOllama(messages, true, temperature);
  return chatOllama(messages, false, temperature);
}

async function withRetries<T>(fn: () => Promise<T>, retries: number): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, 800 * (attempt + 1)));
      }
    }
  }
  throw lastError;
}

async function chatOpenRouter(messages: ChatMessage[], temperature?: number): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY not configured");
  }

  const model = process.env.OPENROUTER_MODEL ?? "google/gemma-4-31b-it:free";

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages,
      ...(temperature !== undefined ? { temperature } : {}),
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenRouter request failed: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content as string;
}

function toGoogleParts(content: ChatMessage["content"]): Array<Record<string, unknown>> {
  if (typeof content === "string") {
    return [{ text: content }];
  }
  return content.map((part) => {
    if (part.type === "text") {
      return { text: part.text };
    }
    const [meta, base64] = part.image_url.url.split(",");
    const mimeMatch = /data:([^;]+);base64/.exec(meta);
    return {
      inline_data: {
        mime_type: mimeMatch?.[1] ?? "image/jpeg",
        data: base64 ?? meta,
      },
    };
  });
}

async function chatGoogleAiStudio(messages: ChatMessage[], temperature?: number): Promise<string> {
  const apiKey = process.env.GOOGLE_AI_STUDIO_API_KEY;
  if (!apiKey) {
    throw new Error("GOOGLE_AI_STUDIO_API_KEY not configured");
  }
  const model = process.env.GOOGLE_AI_STUDIO_MODEL ?? "gemma-3-27b-it";

  const systemMessage = messages.find((m) => m.role === "system");
  const turns = messages.filter((m) => m.role !== "system");

  const body: Record<string, unknown> = {
    contents: turns.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: toGoogleParts(m.content),
    })),
  };
  if (systemMessage) {
    body.systemInstruction = { parts: toGoogleParts(systemMessage.content) };
  }
  if (temperature !== undefined) {
    body.generationConfig = { temperature };
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
  );

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Google AI Studio request failed: ${response.status} ${text}`);
  }

  const data = await response.json();
  return data.candidates[0].content.parts[0].text as string;
}

async function chatOllama(
  messages: ChatMessage[],
  cloud: boolean,
  temperature?: number,
): Promise<string> {
  const baseUrl = cloud
    ? "https://api.ollama.com"
    : process.env.OLLAMA_LOCAL_URL ?? "http://localhost:11434";
  const model = cloud ? "gemma4:cloud" : process.env.OLLAMA_LOCAL_MODEL ?? "gemma3:1b";
  const apiKey = cloud ? process.env.OLLAMA_CLOUD_API_KEY : undefined;

  const response = await fetch(`${baseUrl}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
    },
    body: JSON.stringify({
      model,
      messages,
      stream: false,
      ...(temperature !== undefined ? { options: { temperature } } : {}),
    }),
  });

  if (!response.ok) {
    throw new Error(`Ollama request failed: ${response.status}`);
  }

  const data = await response.json();
  return data.message.content as string;
}

export function extractJson<T>(raw: string): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    if (start === -1 || end === -1) {
      throw new Error("No JSON object found in Gemma response");
    }
    const candidate = raw.slice(start, end + 1);
    try {
      return JSON.parse(candidate) as T;
    } catch {
      const repaired = candidate.replace(/,(\s*[}\]])/g, "$1");
      return JSON.parse(repaired) as T;
    }
  }
}
