"use client";

import { useState } from "react";
import { TripForm } from "@/components/TripForm";
import { TripRequest } from "@/types";
import { Plane } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const handleTripSubmit = async (data: TripRequest) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/generate-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to generate trip");

      const itinerary = await response.json();
      localStorage.setItem("currentTrip", JSON.stringify(itinerary));
      router.push("/planner");
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to generate trip. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100 via-background to-background dark:from-blue-950 dark:via-background dark:to-background flex flex-col items-center justify-center p-4 md:p-24 relative overflow-hidden">

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="text-center mb-12 space-y-4 max-w-2xl z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
          <Plane className="w-4 h-4" />
          AI-Powered Travel Assistant
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
          Discover Your Next Adventure
        </h1>
        <p className="text-lg text-muted-foreground">
          Tell us where you want to go, and we'll build the perfect itinerary for you in seconds.
        </p>
      </div>

      <div className="z-10 w-full flex justify-center">
        <TripForm onSubmit={handleTripSubmit} isLoading={isLoading} />
      </div>
    </main>
  );
}
