"use client";

import { useState } from "react";
import { Send, Loader2, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInterfaceProps {
    onSendMessage: (message: string) => Promise<void>;
    isLoading: boolean;
}

export function ChatInterface({ onSendMessage, isLoading }: ChatInterfaceProps) {
    const [message, setMessage] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim() || isLoading) return;

        const currentMessage = message;
        setMessage("");
        await onSendMessage(currentMessage);
    };

    return (
        <>
            {/* Floating Action Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 p-4 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 z-50"
            >
                <MessageSquare className="w-6 h-6" />
            </button>

            {/* Chat Window */}
            <div
                className={cn(
                    "fixed bottom-24 right-6 w-80 md:w-96 bg-card border border-border rounded-xl shadow-2xl transition-all duration-300 transform z-50 flex flex-col",
                    isOpen
                        ? "opacity-100 translate-y-0 scale-100"
                        : "opacity-0 translate-y-10 scale-95 pointer-events-none"
                )}
            >
                <div className="p-4 border-b border-border bg-muted/50 rounded-t-xl">
                    <h3 className="font-semibold flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-primary" />
                        HappyHop Assistant
                    </h3>
                    <p className="text-xs text-muted-foreground">
                        Ask to change dates, add stops, or adjust budget.
                    </p>
                </div>

                <div className="p-4 h-64 overflow-y-auto bg-background/50">
                    <div className="text-sm text-muted-foreground text-center mt-20">
                        "Add a dinner spot on Day 1" <br />
                        "Make it more budget friendly" <br />
                        "Swap the museum for a park"
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-4 border-t border-border bg-background rounded-b-xl">
                    <div className="relative">
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Type a request..."
                            className="w-full pr-10 pl-4 py-2 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary/50 outline-none"
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !message.trim()}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-primary hover:text-primary/80 disabled:opacity-50"
                        >
                            {isLoading ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <Send className="w-4 h-4" />
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
