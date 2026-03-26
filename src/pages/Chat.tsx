import { useState, useRef, useEffect } from "react";
import { CHAT_MESSAGES, getAIResponse } from "@/lib/demoData";
import { Send, Sparkles } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import mascot from "@/assets/mascot.png";

interface Message {
  id: number;
  role: "user" | "ai";
  text: string;
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>(CHAT_MESSAGES);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(CHAT_MESSAGES.length + 1);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: nextId.current++, role: "user", text: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const aiText = getAIResponse(userMsg.text);
      setMessages((prev) => [...prev, { id: nextId.current++, role: "ai", text: aiText }]);
      setTyping(false);
    }, 1500);
  };

  const suggestions = ["How's my cycle?", "Tips for cramps", "Am I ovulating soon?", "Mood tips"];

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6 max-w-2xl flex flex-col" style={{ height: "calc(100vh - 140px)" }}>
        <div className="flex items-center gap-3 mb-4">
          <img src={mascot} alt="" className="h-9 w-9" />
          <div>
            <h1 className="font-serif text-lg font-bold text-gradient">Saheli AI</h1>
            <p className="text-xs text-muted-foreground">Your personal wellness assistant</p>
          </div>
          <span className="ml-auto inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-secondary font-medium">
            <Sparkles size={12} /> AI Confidence: 92%
          </span>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  msg.role === "user"
                    ? "bg-primary/40 text-foreground rounded-br-md"
                    : "glass-card text-foreground rounded-bl-md"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="glass-card rounded-2xl rounded-bl-md px-4 py-3 text-sm">
                <span className="inline-flex gap-1">
                  <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
                  <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0.15s" }} />
                  <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0.3s" }} />
                </span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        <div className="flex gap-2 overflow-x-auto py-3">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => setInput(s)}
              className="whitespace-nowrap px-3 py-1.5 rounded-full bg-muted text-xs font-medium hover:bg-primary/20 transition-colors shrink-0"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex gap-2 items-center"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Saheli anything..."
            className="flex-1 px-4 py-3 rounded-2xl bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="p-3 rounded-2xl bg-primary text-primary-foreground transition-all hover:opacity-90 disabled:opacity-40"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </PageTransition>
  );
};

export default Chat;
