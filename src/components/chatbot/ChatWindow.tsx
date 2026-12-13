
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Send, X } from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import type { Message } from "./useChat";
import { useResizable } from "./useResizable";

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  onSubmit: (message: string) => void;
  onClose: () => void;
}

export default function ChatWindow({
  messages,
  isLoading,
  onSubmit,
  onClose,
}: ChatWindowProps) {
  const [input, setInput] = useState("");
  const { chatSize, startResizing } = useResizable();
  const endRef = useRef<HTMLDivElement>(null);

  // Keep the newest message in view.
  useEffect(() => {
    const list = endRef.current?.parentElement;

    if (list) {
      list.scrollTop = list.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!input.trim() || isLoading) return;

    onSubmit(input);
    setInput("");
  };

  return (
    <section
      className="relative mb-4 flex max-h-[calc(100dvh-7rem)] min-h-80 max-w-[calc(100vw-1.5rem)] min-w-72 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl backdrop-blur-md"
      style={{
        width: `${chatSize.width}px`,
        height: `${chatSize.height}px`,
      }}
      aria-label="Portfolio assistant"
    >
      {/* Resize handle */}

      <button
        type="button"
        onPointerDown={startResizing}
        className="absolute bottom-0 left-0 z-10 h-8 w-8 cursor-sw-resize touch-none text-[var(--muted)]"
        aria-label="Resize chat window from the lower-left corner"
        title="Drag to resize"
      >
        ◢
      </button>

      {/* Header */}

      <header className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
        <div>
          <h2 className="font-semibold">
            Ask Rajesh&apos;s assistant
          </h2>

          <p className="text-xs text-[var(--muted)]">
            Answers use portfolio information only.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded p-1"
          aria-label="Close chatbot"
        >
          <X size={20} />
        </button>
      </header>

      {/* Messages */}

      <div
        className="flex-1 space-y-3 overflow-y-auto p-4"
        aria-live="polite"
      >
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`max-w-[92%] min-w-0 rounded-2xl px-4 py-3 text-sm leading-7 ${message.role === "user"
                ? "ml-auto bg-[var(--primary)] text-white"
                : "bg-[var(--background)] text-[var(--foreground)]"
              }`}
          >
            {message.role === "assistant" ? (
              <div
                className="
                  space-y-3

                  [&_h1]:text-lg
                  [&_h1]:font-bold

                  [&_h2]:text-base
                  [&_h2]:font-bold

                  [&_h3]:font-semibold

                  [&_p]:leading-7

                  [&_ul]:my-2
                  [&_ul]:list-disc
                  [&_ul]:space-y-1
                  [&_ul]:pl-5

                  [&_ol]:my-2
                  [&_ol]:list-decimal
                  [&_ol]:space-y-1
                  [&_ol]:pl-5

                  [&_li]:pl-1
                  [&_strong]:font-semibold

                  [&_a]:text-[var(--secondary)]
                  [&_a]:underline
                  [&_a]:underline-offset-2

                  [&_code]:rounded-md
                  [&_code]:bg-[var(--surface)]
                  [&_code]:px-1
                  [&_code]:py-0.5

                  [&_pre]:overflow-x-auto
                  [&_pre]:rounded-xl
                  [&_pre]:bg-[var(--surface)]
                  [&_pre]:p-3

                  [&_pre_code]:bg-transparent
                  [&_pre_code]:p-0

                  [&_blockquote]:border-l-2
                  [&_blockquote]:border-[var(--secondary)]
                  [&_blockquote]:pl-3

                  [&_table]:block
                  [&_table]:max-w-full
                  [&_table]:overflow-x-auto
                  [&_table]:border-collapse

                  [&_th]:border-b
                  [&_th]:p-2

                  [&_td]:border-b
                  [&_td]:p-2
                "
              >
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    a: ({ href, children }) => (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--secondary)] underline"
                      >
                        {children}
                      </a>
                    ),
                  }}
                >
                  {message.content}
                </ReactMarkdown>
              </div>
            ) : (
              <p className="whitespace-pre-wrap">
                {message.content}
              </p>
            )}
          </div>
        ))}

        {isLoading && (
          <p className="text-sm text-[var(--muted)]">
            Thinking…
          </p>
        )}

        <div ref={endRef} />
      </div>

      {/* Input */}

      <form
        onSubmit={sendMessage}
        className="border-t border-[var(--border)] p-3"
      >
        <div className="flex gap-2">
          <label
            htmlFor="chat-message"
            className="sr-only"
          >
            Ask a question about Rajesh
          </label>

          <input
            id="chat-message"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            maxLength={1000}
            placeholder="Ask about Rajesh..."
            className="min-w-0 flex-1 rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm"
            disabled={isLoading}
          />

          <button
            type="submit"
            className="rounded-lg bg-[var(--primary)] p-2 text-white disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isLoading || !input.trim()}
            aria-label="Send message"
          >
            <Send size={18} />
          </button>
        </div>
      </form>
    </section>
  );
}
