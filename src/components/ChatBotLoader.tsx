"use client";

import dynamic from "next/dynamic";

const ChatBot = dynamic(
  () => import("@/components/ChatBot").then((mod) => mod.ChatBot),
  { ssr: false }
);

/** Lazy client-only wrapper for the floating FAQ assistant so it does not impact SSR or Lighthouse. */
export function ChatBotLoader() {
  return <ChatBot />;
}
