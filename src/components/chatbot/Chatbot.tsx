import { lazy, Suspense, useEffect, useState } from "react";

import robotIcon from "../../assets/images/chatbot/LittleRobotIcon.svg";
const loadChatWindow = () => import("./ChatWindow");
const ChatWindow = lazy(loadChatWindow);
import { suggestedQuestions } from "./constants";
import { useChat } from "./useChat";

/** How long each question shows, and how long only the icon stays before they return. */
const SUGGESTION_STEP_MS = 3_500;
const SUGGESTION_PAUSE_MS = 30_000;

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [suggestionIndex, setSuggestionIndex] = useState(0);
  const { messages, isLoading, submitMessage } = useChat();

  const [suggestionsOn, setSuggestionsOn] = useState(true);

  // Questions run through the list once (same pace as before), disappear, and come back later.
  useEffect(() => {
    let timer = 0;
    const cycle = () => {
      let i = 0;
      timer = window.setInterval(() => {
        i += 1;
        if (i < suggestedQuestions.length) {
          setSuggestionIndex(i);
          return;
        }
        window.clearInterval(timer);
        setSuggestionsOn(false);
        timer = window.setTimeout(() => {
          setSuggestionIndex(0);
          setSuggestionsOn(true);
          cycle();
        }, SUGGESTION_PAUSE_MS);
      }, SUGGESTION_STEP_MS);
    };
    cycle();
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(timer);
    };
  }, []);

  const toggle = () => setIsOpen((open) => !open);

  const sendSuggestion = () => {
    setIsOpen(true);
    void submitMessage(suggestedQuestions[suggestionIndex]);
  };

  return (
    <div className="fixed right-3 bottom-20 z-50 sm:right-5 sm:bottom-16">
      {isOpen && (
        <Suspense fallback={null}>
          <ChatWindow
            messages={messages}
            isLoading={isLoading}
            onSubmit={(message) => void submitMessage(message)}
            onClose={() => setIsOpen(false)}
          />
        </Suspense>
      )}

      <div className="flex items-center justify-end gap-3">
        {suggestionsOn && !isOpen && (
        <button
          key={suggestionIndex}
          type="button"
          onClick={sendSuggestion}
          onPointerEnter={() => void loadChatWindow()}
          disabled={isLoading}
          className="chat-suggestion-in fixed right-20 bottom-6 max-w-56 truncate rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--secondary)] shadow-lg hover:border-[var(--secondary)] disabled:cursor-not-allowed disabled:opacity-60 sm:block"
          title={suggestedQuestions[suggestionIndex]}
        >
          {suggestedQuestions[suggestionIndex]}
        </button>
        )}
        <button
          type="button"
          onClick={toggle}
          onPointerEnter={() => void loadChatWindow()}
          onFocus={() => void loadChatWindow()}
          className="fixed right-2 bottom-1 flex h-14 w-14 items-center justify-center bg-transparent text-white shadow-lg transition-all duration-300 hover:scale-110 hover:opacity-90 sm:h-20 sm:w-20"
          aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
          aria-expanded={isOpen}
        >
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
