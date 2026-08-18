import { MessageCircle } from "lucide-react";

export function ChatBubble() {
  return (
    <button
      aria-label="Chat with us"
      className="fixed right-6 bottom-24 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white text-black shadow-lg sm:bottom-6"
    >
      <MessageCircle className="h-5 w-5" strokeWidth={1.5} />
    </button>
  );
}
