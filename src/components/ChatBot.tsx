"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  ChandraguptaHeadAvatar,
  ChandraguptaSvg,
} from "@/components/ChandraguptaSvg";
import {
  botFallback,
  botFaqItems,
  botGreeting,
  type BotAction,
  type BotFaqItem,
} from "@/data/botFaq";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  actions?: BotAction[];
}

const TOUCH_TAG_STORAGE_KEY = "chandragupta_touch_tag_shown";

function matchFaqByKeywords(input: string): BotFaqItem | null {
  const normalized = input.toLowerCase().trim();
  if (!normalized) return null;

  let bestItem: BotFaqItem | null = null;
  let bestScore = 0;

  for (const item of botFaqItems) {
    let score = 0;
    for (const kw of item.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestItem = item;
    }
  }

  return bestScore > 0 ? bestItem : null;
}

/** Rule-based floating FAQ assistant featuring Chandragupta as the interactive button. */
export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showTouchTag, setShowTouchTag] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "greeting", sender: "bot", text: botGreeting },
  ]);
  const [askedIds, setAskedIds] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasOpenRef = useRef(false);

  const remainingChips = useMemo(
    () => botFaqItems.filter((item) => !askedIds.includes(item.id)),
    [askedIds]
  );

  // On touch devices (no hover), show speech-bubble tag once per session after 3s, auto-hide after 6s
  useEffect(() => {
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (!isTouch) return;

    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(TOUCH_TAG_STORAGE_KEY) === "1";
    } catch {
      alreadySeen = false;
    }
    if (alreadySeen) return;

    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    const showTimer = setTimeout(() => {
      setShowTouchTag(true);
      try {
        sessionStorage.setItem(TOUCH_TAG_STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      hideTimer = setTimeout(() => {
        setShowTouchTag(false);
      }, 6000);
    }, 3000);

    return () => {
      clearTimeout(showTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  // Manage focus on open/close and Escape key
  useEffect(() => {
    if (isOpen) {
      setShowTouchTag(false);
      setIsHovered(false);
      wasOpenRef.current = true;
      const focusTimer = setTimeout(() => {
        inputRef.current?.focus();
      }, 50);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setIsOpen(false);
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        clearTimeout(focusTimer);
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleButtonRef.current?.focus();
    }
  }, [isOpen]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (!isOpen) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    messagesEndRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [messages, isTyping, isOpen]);

  // Cleanup typing timer on unmount
  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, []);

  const queueBotReply = (
    userText: string,
    replyText: string,
    actions?: BotAction[],
    faqId?: string
  ) => {
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: "user",
      text: userText,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (faqId) {
      setAskedIds((prev) => (prev.includes(faqId) ? prev : [...prev, faqId]));
    }
    setIsTyping(true);

    typingTimerRef.current = setTimeout(() => {
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: "bot",
        text: replyText,
        actions,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
  };

  const handleChipClick = (item: BotFaqItem) => {
    if (isTyping) return;
    queueBotReply(item.question, item.answer, item.actions, item.id);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isTyping) return;

    setInputValue("");
    const match = matchFaqByKeywords(trimmed);
    if (match) {
      queueBotReply(trimmed, match.answer, match.actions, match.id);
    } else {
      queueBotReply(trimmed, botFallback.answer, botFallback.actions);
    }
  };

  const handleClearChat = () => {
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    setIsTyping(false);
    setAskedIds([]);
    setMessages([{ id: "greeting", sender: "bot", text: botGreeting }]);
  };

  const characterState: "idle" | "hover" | "open" = isOpen
    ? "open"
    : isHovered
      ? "hover"
      : "idle";

  const showSpeechTag = !isOpen && (isHovered || showTouchTag);

  return (
    <>
      {/* Speech-bubble tag above/left of Chandragupta */}
      {showSpeechTag && (
        <div
          role="status"
          className="animate-chat-in pointer-events-none fixed right-24 z-50 max-w-[230px] rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-xs leading-snug font-medium text-[var(--text)] shadow-[0_0_24px_rgba(59,130,246,0.28)] backdrop-blur-md sm:right-28"
          style={{ bottom: "calc(74px + env(safe-area-inset-bottom, 0px))" }}
        >
          <span>{botGreeting}</span>
          {/* Speech bubble tail */}
          <span
            aria-hidden="true"
            className="absolute -right-1.5 bottom-3 h-3 w-3 rotate-45 border-r border-b border-[var(--line)] bg-[var(--surface)]"
          />
        </div>
      )}

      {/* Chandragupta Floating Character Button */}
      {!isOpen && (
        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setIsOpen(true)}
          onPointerEnter={() => setIsHovered(true)}
          onPointerLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          aria-label="Open chat with Chandragupta"
          className="fixed right-4 z-50 flex cursor-pointer items-end justify-center rounded-2xl p-1 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-[var(--blue2)]"
          style={{ bottom: "calc(16px + env(safe-area-inset-bottom, 0px))" }}
        >
          <ChandraguptaSvg state={characterState} />
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Chandragupta — Pransu's portfolio assistant"
          className="animate-chat-in fixed inset-x-0 bottom-0 z-50 flex h-[80dvh] w-full flex-col overflow-hidden rounded-t-[20px] border border-[var(--line)] bg-[var(--surface)]/95 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:inset-x-auto sm:right-4 sm:bottom-4 sm:h-[520px] sm:max-h-[520px] sm:w-[360px] sm:rounded-[20px]"
          style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <ChandraguptaHeadAvatar />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-heading text-sm font-bold text-[var(--text)]">
                    Chandragupta
                  </h2>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    online
                  </span>
                </div>
                <p className="text-[11px] text-[var(--muted)]">
                  Pransu&apos;s portfolio assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleClearChat}
                className="rounded-lg border border-[var(--line)] bg-[var(--surface2)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)] transition-colors hover:border-[var(--blue)] hover:text-[var(--text)]"
              >
                Clear chat
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat assistant"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface2)] hover:text-[var(--text)]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18 6 6 18M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            aria-live="polite"
            className="chat-scrollbar flex-1 space-y-3 overflow-y-auto px-4 py-4"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`animate-chat-in flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`flex max-w-[90%] items-end gap-2 ${
                    msg.sender === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {msg.sender === "bot" && <ChandraguptaHeadAvatar />}
                  <div
                    className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "rounded-br-sm bg-[var(--blue)] text-white"
                        : "rounded-bl-sm border border-[var(--line)] bg-[var(--surface2)] text-[var(--text)]"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2 ml-9 flex flex-wrap gap-2">
                    {msg.actions.map((action) => {
                      const isExternal = action.href.startsWith("http");
                      return (
                        <a
                          key={`${msg.id}-${action.label}`}
                          href={action.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          onClick={() => {
                            if (action.href.startsWith("#")) {
                              setIsOpen(false);
                            }
                          }}
                          className="inline-flex items-center rounded-lg border border-[var(--blue)]/50 bg-[var(--blue)]/10 px-2.5 py-1 text-xs font-medium text-[var(--blue2)] transition-colors hover:bg-[var(--blue)] hover:text-white"
                        >
                          {action.label}
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="animate-chat-in flex items-end gap-2">
                <ChandraguptaHeadAvatar />
                <div
                  aria-label="Chandragupta is typing"
                  className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-[var(--line)] bg-[var(--surface2)] px-4 py-3"
                >
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--blue2)] [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--blue2)] [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--blue2)]" />
                </div>
              </div>
            )}

            {/* Quick-reply chips */}
            {!isTyping && remainingChips.length > 0 && (
              <div className="pt-2">
                <p className="mb-2 text-[11px] font-medium text-[var(--muted)]">
                  Quick questions:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {remainingChips.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleChipClick(item)}
                      className="rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-2.5 py-1.5 text-left text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--blue)] hover:text-[var(--blue2)]"
                    >
                      {item.question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[var(--line)] px-3 py-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask Chandragupta about Pransu..."
              aria-label="Ask Chandragupta a question about Pransu"
              className="min-w-0 flex-1 rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-3.5 py-2 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--blue)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              aria-label="Send message"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--blue)] text-white transition-colors hover:bg-[var(--blue2)] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m22 2-7 20-4-9-9-4Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M22 2 11 13"
                />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
