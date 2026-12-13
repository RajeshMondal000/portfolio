import { useRef, useState } from "react";

export interface Message {
  role: "assistant" | "user";
  content: string;
}

const greeting: Message = {
  role: "assistant",
  content:
    "Hi! Ask me anything about Rajesh's skills, projects, experience, or contact details.",
};

/** Conversation state and the request to the /api/chat Function. */
export function useChat() {
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [isLoading, setIsLoading] = useState(false);
  const requestInFlight = useRef(false);

  const submitMessage = async (rawMessage: string) => {
    const message = rawMessage.trim();

    // Prevent duplicate requests from rapid clicks or submissions.
    if (!message || requestInFlight.current) return;

    requestInFlight.current = true;

    setMessages((current) => [
      ...current,
      {
        role: "user",
        content: message,
      },
    ]);

    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        answer?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(
          data.error || "The chatbot could not answer right now.",
        );
      }

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            data.answer ||
            data.error ||
            "Sorry, I couldn't answer that right now.",
        },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            error instanceof Error && !(error instanceof TypeError)
              ? error.message
              : "Unable to reach the chatbot. Please try again shortly.",
        },
      ]);
    } finally {
      requestInFlight.current = false;
      setIsLoading(false);
    }
  };

  return { messages, isLoading, submitMessage };
}
