"use client";

import { useState } from "react";
import { TripRequest } from "@/types";
import { Calendar, MapPin, Wallet, Heart, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface TripFormProps {
    onSubmit: (data: TripRequest) => void;
    isLoading: boolean;
}

export function TripForm({ onSubmit, isLoading }: TripFormProps) {
    const [destination, setDestination] = useState("");
    const [days, setDays] = useState(3);
    const [startDate, setStartDate] = useState("");
    const [budget, setBudget] = useState<TripRequest["budget"]>("moderate");
    const [interests, setInterests] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const interestList = interests.split(",").map((i) => i.trim()).filter(Boolean);
        onSubmit({
            destination,
            days,
            startDate,
            budget,
            interests: interestList.length > 0 ? interestList : ["General Sightseeing"],
        });
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6 bg-card p-8 rounded-xl shadow-lg border border-border/50 backdrop-blur-sm">
            <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    Destination
                </label>
                <input
                    type="text"
                    required
                    placeholder="e.g., Paris, Tokyo, New York"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full p-3 rounded-lg bg-background border border-input focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        Start Date
                    </label>
                    <input
                        type="date"
                        required
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full p-3 rounded-lg bg-background border border-input focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        Duration (Days)
                    </label>
                    <input
                        type="number"
                        min={1}
                        max={14}
                        value={days}
                        onChange={(e) => setDays(parseInt(e.target.value))}
                        className="w-full p-3 rounded-lg bg-background border border-input focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                        <Wallet className="w-4 h-4 text-primary" />
                        Budget
                    </label>
                    <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value as TripRequest["budget"])}
                        className="w-full p-3 rounded-lg bg-background border border-input focus:ring-2 focus:ring-primary/50 outline-none transition-all appearance-none"
                    >
                        <option value="budget">Budget</option>
                        <option value="moderate">Moderate</option>
                        <option value="luxury">Luxury</option>
                    </select>
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                    <Heart className="w-4 h-4 text-primary" />
                    Interests (comma separated)
                </label>
                <input
                    type="text"
                    placeholder="e.g., Food, History, Art"
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    className="w-full p-3 rounded-lg bg-background border border-input focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                />
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className={cn(
                    "w-full py-4 rounded-lg font-semibold text-white transition-all flex items-center justify-center gap-2",
                    isLoading
                        ? "bg-muted-foreground cursor-not-allowed"
                        : "bg-primary hover:bg-primary/90 shadow-lg hover:shadow-primary/25"
                )}
            >
                {isLoading ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Generating Plan...
                    </>
                ) : (
                    "Plan My Trip"
                )}
            </button>
        </form>
    );
}
