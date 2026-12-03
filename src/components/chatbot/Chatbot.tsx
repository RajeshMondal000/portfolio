import { useEffect, useRef, useState } from "react";
import type { FormEvent, PointerEvent as ReactPointerEvent } from "react";
import { Send, X } from "lucide-react";
import robotIcon from "../../assets/images/chatbot/LittleRobotIcon.svg";
interface Message {
  role: "assistant" | "user";
  content: string;
}

interface ChatSize {
  width: number;
  height: number;
}

const suggestedQuestions = [
  "What are Rajesh's main skills?",
  "What projects has Rajesh built?",
  "How can I contact Rajesh?",
];

const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(Math.max(value, minimum), maximum);

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const requestInFlight = useRef(false);
  const [isResizing, setIsResizing] = useState(false);
  const [suggestionIndex, setSuggestionIndex] = useState(0);
  const [chatSize, setChatSize] = useState<ChatSize>({ width: 384, height: 512 });
  const resizeStart = useRef<{ x: number; y: number; size: ChatSize } | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! Ask me anything about Rajesh's skills, projects, experience, or contact details.",
    },
  ]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSuggestionIndex((index) => (index + 1) % suggestedQuestions.length);
    }, 3_500);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isResizing) return;

    const handlePointerMove = (event: PointerEvent) => {
      const start = resizeStart.current;
      if (!start) return;

      setChatSize({
        width: clamp(start.size.width + start.x - event.clientX, 288, window.innerWidth - 40),
        height: clamp(start.size.height + start.y - event.clientY, 320, window.innerHeight - 112),
      });
    };
    const stopResizing = () => setIsResizing(false);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", stopResizing);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", stopResizing);
    };
  }, [isResizing]);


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

    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = (await response.json()) as {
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
            error instanceof Error
              ? error.message
              : "Unable to reach the chatbot. Please try again shortly.",
        },
      ]);
    } finally {
      requestInFlight.current = false;
      setIsLoading(false);
    }
  };


  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitMessage(input);
  };

  const startResizing = (event: ReactPointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    resizeStart.current = {
      x: event.clientX,
      y: event.clientY,
      size: chatSize,
    };
    setIsResizing(true);
  };

  const sendSuggestion = () => {
    setIsOpen(true);
    void submitMessage(suggestedQuestions[suggestionIndex]);
  };

  return (
    <div className="fixed bottom-20 right-3 z-50 sm:bottom-16 sm:right-5">
      {isOpen && (
        <section
          className="relative mb-4 flex min-h-80 min-w-72 max-h-[calc(100dvh-7rem)] max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl backdrop-blur-md"
          style={{ width: `${chatSize.width}px`, height: `${chatSize.height}px` }}
          aria-label="Portfolio assistant"
        >
          <button
            type="button"
            onPointerDown={startResizing}
            className="absolute bottom-0 left-0 z-10 h-8 w-8 cursor-sw-resize touch-none text-[var(--muted)]"
            aria-label="Resize chat window from the lower-left corner"
            title="Drag to resize"
          >
            ◢
          </button>
          <header className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
            <div>
              <h2 className="font-semibold">Ask Rajesh&apos;s assistant</h2>
              <p className="text-xs text-[var(--muted)]">Answers use portfolio information only.</p>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} className="rounded p-1" aria-label="Close chatbot">
              <X size={20} />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {messages.map((message, index) => (
              <p
                key={`${message.role}-${index}`}
                className={`max-w-[90%] rounded-xl px-3 py-2 text-sm leading-6 ${message.role === "user" ? "ml-auto bg-[var(--primary)] text-white" : "bg-[var(--background)] text-[var(--foreground)]"}`}
              >
                {message.content}
              </p>
            ))}
            {isLoading && <p className="text-sm text-[var(--muted)]">Thinking…</p>}
          </div>

          <form onSubmit={sendMessage} className="border-t border-[var(--border)] p-3">
            <div className="flex gap-2">
              <label htmlFor="chat-message" className="sr-only">Ask a question about Rajesh</label>
              <input id="chat-message" value={input} onChange={(event) => setInput(event.target.value)} maxLength={1000} placeholder="Ask about Rajesh..." className="min-w-0 flex-1 rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" disabled={isLoading} />
              <button type="submit" className="rounded-lg bg-[var(--primary)] p-2 text-white disabled:cursor-not-allowed disabled:opacity-60" disabled={isLoading || !input.trim()} aria-label="Send message">
                <Send size={18} />
              </button>
            </div>
          </form>
        </section>
      )}

      <div className="flex items-center justify-end gap-3">
        <button
          key={suggestionIndex}
          type="button"
          onClick={sendSuggestion}
          disabled={isLoading}
          className="
          chat-suggestion-in 
          max-w-56 truncate 
          rounded-full 
          border border-[var(--border)] 
          bg-[var(--surface)] 
          fixed
          bottom-6
          right-20
          px-3 
          py-2 
          text-sm 
          text-[var(--secondary)] 
          shadow-lg 
          hover:border-[var(--secondary)] 
          disabled:cursor-not-allowed 
          disabled:opacity-60
          sm:block"
          title={suggestedQuestions[suggestionIndex]}
        >
          {suggestedQuestions[suggestionIndex]}
        </button>
        <button type="button" onClick={() => setIsOpen((open) => !open)} className="
          fixed
          bottom-1
          right-2
          flex
          items-center
          justify-center
          h-14 
          w-14 
          sm:h-20 
          sm:w-20
          bg-transparent
          transition-all
          duration-300
          hover:scale-110
          text-white
          shadow-lg 
          hover:opacity-90"
          aria-label={isOpen ? "Close chatbot" : "Open chatbot"} aria-expanded={isOpen}>
          <img
            src={robotIcon}
            alt="AI Assistant"
            className="h-14 w-14 object-contain sm:h-20 sm:w-20"
          />
        </button>
      </div>
    </div>
  );
}
