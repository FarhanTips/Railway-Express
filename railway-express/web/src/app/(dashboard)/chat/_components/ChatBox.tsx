"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { sendChatMessage } from "@/lib/actions/chat";
import { Bot, Loader2, MessageCircle, Send, User } from "lucide-react";
import MarkdownMessage from "./MarkdownMessage";
import { FormEvent, useEffect, useRef, useState } from "react";

type Message = {
    role: "user" | "assistant";
    text: string;
};

export default function ChatBox() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const message = input.trim();
        if (!message || loading) return;

        setMessages((prev) => [...prev, { role: "user", text: message }]);
        setInput("");
        setLoading(true);

        try {
            const res = await sendChatMessage(message);
            setMessages((prev) => [
                ...prev,
                { role: "assistant", text: res.msg },
            ]);
        } catch {
            toast.add({
                type: "error",
                description: "Could not get a response. Please try again.",
                priority: "high",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-[calc(100svh-9rem)] min-h-105 flex-col overflow-hidden rounded-2xl border bg-card shadow-sm sm:h-[calc(100svh-10rem)]">
            <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
                {messages.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-center">
                        <span className="flex size-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                            <MessageCircle className="size-6" aria-hidden="true" />
                        </span>
                        <h2 className="mt-4 text-base font-semibold text-slate-900">
                            How can I help you?
                        </h2>
                        <p className="mt-1 max-w-xs text-sm text-slate-500">
                            Send a message below to start a conversation.
                        </p>
                    </div>
                ) : (
                    messages.map((message, index) => (
                        <div
                            key={index}
                            className={`flex items-start gap-3 ${
                                message.role === "user"
                                    ? "justify-end"
                                    : "justify-start"
                            }`}
                        >
                            {message.role === "assistant" && (
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                                    <Bot className="size-4" aria-hidden="true" />
                                </span>
                            )}
                            <div
                                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed wrap-break-word sm:max-w-[75%] ${
                                    message.role === "user"
                                        ? "bg-blue-600 whitespace-pre-wrap text-white"
                                        : "bg-slate-100 text-slate-800"
                                }`}
                            >
                                {message.role === "assistant" ? (
                                    <MarkdownMessage text={message.text} />
                                ) : (
                                    message.text
                                )}
                            </div>
                            {message.role === "user" && (
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                                    <User className="size-4" aria-hidden="true" />
                                </span>
                            )}
                        </div>
                    ))
                )}

                {loading && (
                    <div className="flex items-start gap-3">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                            <Bot className="size-4" aria-hidden="true" />
                        </span>
                        <p className="flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-2.5 text-sm text-slate-600">
                            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                            Thinking...
                        </p>
                    </div>
                )}

                <div ref={bottomRef} />
            </div>

            <form
                onSubmit={handleSubmit}
                className="flex items-end gap-2 border-t bg-background p-3 sm:p-4"
            >
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            e.currentTarget.form?.requestSubmit();
                        }
                    }}
                    rows={1}
                    placeholder="Type your message..."
                    disabled={loading}
                    className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-3 focus:ring-blue-500/20 disabled:opacity-60"
                />
                <Button
                    type="submit"
                    disabled={loading || !input.trim()}
                    aria-label="Send message"
                    className="h-11 w-11 shrink-0 cursor-pointer rounded-xl bg-blue-600 p-0 text-white shadow-md shadow-blue-600/25 transition-colors hover:bg-blue-700 disabled:cursor-not-allowed"
                >
                    {loading ? (
                        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    ) : (
                        <Send className="size-4" aria-hidden="true" />
                    )}
                </Button>
            </form>
        </div>
    );
}
