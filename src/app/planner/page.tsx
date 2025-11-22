"use client";

import { useEffect, useState } from "react";
import { ItineraryTimeline } from "@/components/ItineraryTimeline";
import { ChatInterface } from "@/components/ChatInterface";
import { Itinerary } from "@/types";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

export default function PlannerPage() {
    const [itinerary, setItinerary] = useState<Itinerary | null>(null);
    const [isUpdating, setIsUpdating] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const savedTrip = localStorage.getItem("currentTrip");
        if (savedTrip) {
            const parsedItinerary = JSON.parse(savedTrip);
            setItinerary(parsedItinerary);
        } else {
            router.push("/");
        }
    }, [router]);

    const handleUpdateTrip = async (message: string) => {
        if (!itinerary) return;
        setIsUpdating(true);
        try {
            const response = await fetch("/api/update-trip", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    currentItinerary: itinerary,
                    userRequest: message,
                }),
            });

            if (!response.ok) throw new Error("Failed to update trip");

            const updatedItinerary = await response.json();
            setItinerary(updatedItinerary);
            localStorage.setItem("currentTrip", JSON.stringify(updatedItinerary));
        } catch (error) {
            console.error("Error updating trip:", error);
            alert("Failed to update trip. Please try again.");
        } finally {
            setIsUpdating(false);
        }
    };

    if (!itinerary) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>
                </div>

                <div className="relative">
                    {isUpdating && (
                        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center rounded-xl">
                            <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
                            <p className="text-lg font-medium animate-pulse">Updating your adventure...</p>
                        </div>
                    )}
                    <ItineraryTimeline itinerary={itinerary} />
                </div>
                <ChatInterface onSendMessage={handleUpdateTrip} isLoading={isUpdating} />
            </div>
        </main>
    );
}
