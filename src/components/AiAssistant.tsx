"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, Send, X, Bot, Globe } from "lucide-react";
import { usePathname } from "next/navigation";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState<"id" | "en">("id");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [triggerHover, setTriggerHover] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const t = {
    id: {
      buttonTrigger: "TANYA AI DHYMS",
      headerSubtitle: "Powered by Dhyms",
      welcomeTitle: "Halo! Ada yang ingin ditanyakan?",
      welcomeDesc:
        "Coba tanya seputar tech stack, keahlian, atau pengalaman kerja Dhymas.",
      suggestion1: "💡 Apa saja tech stack Dhymas?",
      suggestion2: "💼 Bagaimana pengalaman kerjanya?",
      placeholder: "Ketik pertanyaan...",
      errorServer: "Maaf, terjadi kesalahan pada server.",
      errorConnect: "Gagal terhubung ke server.",
      typing: "Sedang mengetik...",
    },
    en: {
      buttonTrigger: "ASK DHYMAS AI",
      headerSubtitle: "Powered by Dhyms",
      welcomeTitle: "Hello! How can I help you?",
      welcomeDesc:
        "Feel free to ask about Dhymas's tech stack, skills, or work experience.",
      suggestion1: "💡 What is Dhymas's tech stack?",
      suggestion2: "💼 Tell me about his work experience.",
      placeholder: "Type a message...",
      errorServer: "Sorry, a server error occurred.",
      errorConnect: "Failed to connect to the server.",
      typing: "Typing...",
    },
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "id" ? "en" : "id"));
  };

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: query },
    ];
    setMessages(newMessages);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages, lang }),
      });

      const data = await res.json();
      if (data?.role) {
        setMessages((prev) => [...prev, data as Message]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: t[lang].errorServer },
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: t[lang].errorConnect },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const renderFormattedText = (text: string) => {
    return text.split("\n").map((line, lineIdx) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <span
          key={lineIdx}
          className="font-serif"
          style={{
            display: "block",
            marginBottom: line.trim() ? "4px" : "8px",
          }}
        >
          {parts.map((part, partIdx) => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return (
                <strong
                  key={partIdx}
                  className="font-serif"
                  style={{ color: "#ffffff", fontWeight: "600" }}
                >
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return part;
          })}
        </span>
      );
    });
  };

  return (
    <>
      {/* Tombol Trigger (di atas tombol BackToTop yang ada di bottom: 20px) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          onMouseEnter={() => setTriggerHover(true)}
          onMouseLeave={() => setTriggerHover(false)}
          className="font-serif"
          style={{
            position: "fixed",
            bottom: "76px",
            right: "20px",
            zIndex: 9999,
            backgroundColor: triggerHover ? "#f4f4f5" : "#ffffff",
            color: "#09090b",
            padding: "11px 18px",
            borderRadius: "9999px",
            border: "1px solid rgba(255, 255, 255, 0.9)",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontWeight: "600",
            letterSpacing: "0.04em",
            fontSize: "12px",
            cursor: "pointer",
            boxShadow: triggerHover
              ? "0 12px 30px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.2)"
              : "0 8px 24px rgba(0, 0, 0, 0.45)",
            transform: triggerHover ? "translateY(-2px)" : "translateY(0)",
            transition: "all 0.22s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <Sparkles className="w-4 h-4 text-zinc-950" />
          <span className="font-serif">{t[lang].buttonTrigger}</span>
        </button>
      )}

      {/* Modal Chat Box */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "380px",
            maxWidth: "90vw",
            height: "520px",
            maxHeight: "85vh",
            zIndex: 9999,
            backgroundColor: "#09090b",
            borderRadius: "18px",
            border: "1px solid rgba(255, 255, 255, 0.13)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            boxShadow:
              "0 24px 60px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
            color: "#fafafa",
          }}
          className="font-serif animate-in fade-in slide-in-from-bottom-5 duration-300"
        >
          {/* Header */}
          <div
            style={{
              padding: "16px",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "#111114",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  backgroundColor: "#ffffff",
                  color: "#09090b",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3
                  className="font-serif"
                  style={{
                    margin: 0,
                    fontSize: "12.5px",
                    fontWeight: "600",
                    letterSpacing: "0.05em",
                    color: "#ffffff",
                  }}
                >
                  MY AI ASSISTANT
                </h3>
                <p
                  className="font-serif"
                  style={{
                    margin: "2px 0 0 0",
                    fontSize: "11px",
                    color: "#a1a1aa",
                    fontWeight: "400",
                  }}
                >
                  {t[lang].headerSubtitle}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              {/* Tombol Switch Bahasa */}
              <button
                onClick={toggleLanguage}
                title="Switch Language"
                className="font-serif"
                style={{
                  background: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  color: "#f4f4f5",
                  cursor: "pointer",
                  padding: "5px 9px",
                  borderRadius: "8px",
                  fontSize: "10.5px",
                  fontWeight: "600",
                  letterSpacing: "0.05em",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  transition: "all 0.2s ease",
                }}
              >
                <Globe className="w-3.5 h-3.5 text-zinc-300" />
                <span className="font-serif">{lang.toUpperCase()}</span>
              </button>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                style={{
                  background: "transparent",
                  border: "1px solid transparent",
                  borderRadius: "8px",
                  color: "#a1a1aa",
                  cursor: "pointer",
                  padding: "6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s ease",
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chat Body */}
          <div
            className="font-serif"
            style={{
              flex: 1,
              padding: "16px",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              fontSize: "12px",
              backgroundColor: "#09090b",
            }}
          >
            {messages.length === 0 ? (
              <div
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  padding: "0 8px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    backgroundColor: "#141417",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "14px",
                  }}
                >
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4
                  className="font-serif"
                  style={{
                    margin: "0 0 6px 0",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#ffffff",
                  }}
                >
                  {t[lang].welcomeTitle}
                </h4>
                <p
                  className="font-serif"
                  style={{
                    margin: "0 0 20px 0",
                    color: "#a1a1aa",
                    fontSize: "11.5px",
                    lineHeight: "1.55",
                  }}
                >
                  {t[lang].welcomeDesc}
                </p>

                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <button
                    onClick={() =>
                      handleSend(
                        lang === "id"
                          ? "Apa saja tech stack Dhymas?"
                          : "What is Dhymas's tech stack?"
                      )
                    }
                    className="font-serif"
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "11px 13px",
                      borderRadius: "12px",
                      backgroundColor: "#121215",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      color: "#e4e4e7",
                      fontSize: "11.5px",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {t[lang].suggestion1}
                  </button>
                  <button
                    onClick={() =>
                      handleSend(
                        lang === "id"
                          ? "Bagaimana pengalaman kerjanya?"
                          : "Tell me about his work experience."
                      )
                    }
                    className="font-serif"
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "11px 13px",
                      borderRadius: "12px",
                      backgroundColor: "#121215",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      color: "#e4e4e7",
                      fontSize: "11.5px",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {t[lang].suggestion2}
                  </button>
                </div>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    justifyContent:
                      msg.role === "user" ? "flex-end" : "flex-start",
                  }}
                >
                  <div
                    className="font-serif"
                    style={{
                      maxWidth: "85%",
                      padding: "11px 13px",
                      borderRadius:
                        msg.role === "user"
                          ? "14px 14px 4px 14px"
                          : "14px 14px 14px 4px",
                      backgroundColor:
                        msg.role === "user" ? "#ffffff" : "#141417",
                      color: msg.role === "user" ? "#09090b" : "#e4e4e7",
                      border:
                        msg.role === "user"
                          ? "1px solid #ffffff"
                          : "1px solid rgba(255, 255, 255, 0.1)",
                      fontWeight: msg.role === "user" ? "500" : "400",
                      lineHeight: "1.6",
                    }}
                  >
                    {msg.role === "user"
                      ? msg.content
                      : renderFormattedText(msg.content)}
                  </div>
                </div>
              ))
            )}

            {loading && (
              <div style={{ display: "flex", justifyContent: "flex-start" }}>
                <div
                  className="font-serif"
                  style={{
                    padding: "10px 13px",
                    borderRadius: "14px 14px 14px 4px",
                    backgroundColor: "#141417",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "#a1a1aa",
                    fontSize: "11px",
                  }}
                >
                  {t[lang].typing}
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Footer */}
          <div
            style={{
              padding: "12px",
              borderTop: "1px solid rgba(255, 255, 255, 0.1)",
              backgroundColor: "#0e0e11",
            }}
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              style={{ display: "flex", alignItems: "center", gap: "8px" }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t[lang].placeholder}
                className="font-serif"
                style={{
                  flex: 1,
                  backgroundColor: "#16161a",
                  border: "1px solid rgba(255, 255, 255, 0.13)",
                  borderRadius: "11px",
                  padding: "10px 13px",
                  fontSize: "12px",
                  color: "#ffffff",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send message"
                style={{
                  width: "38px",
                  height: "38px",
                  backgroundColor: "#ffffff",
                  color: "#09090b",
                  border: "1px solid #ffffff",
                  borderRadius: "11px",
                  cursor: !input.trim() || loading ? "not-allowed" : "pointer",
                  opacity: !input.trim() || loading ? 0.3 : 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s ease",
                }}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}