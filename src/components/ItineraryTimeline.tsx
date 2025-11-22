"use client";

import { Itinerary, Activity } from "@/types";
import { Clock, MapPin, Wallet, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";

interface ItineraryTimelineProps {
    itinerary: Itinerary;
}

export function ItineraryTimeline({ itinerary }: ItineraryTimelineProps) {
    return (
        <div className="max-w-4xl mx-auto p-6 space-y-8">
            <div className="text-center space-y-4 mb-12">
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
                    {itinerary.title}
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    {itinerary.summary}
                </p>
                <div className="flex justify-center gap-4 text-sm font-medium text-muted-foreground">
                    <span className="flex items-center gap-1">
                        <Navigation className="w-4 h-4" /> {itinerary.destination}
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" /> {itinerary.duration} Days
                    </span>
                    <span className="flex items-center gap-1">
                        <Wallet className="w-4 h-4" /> {itinerary.budget} Budget
                    </span>
                </div>
            </div>

            <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                {itinerary.days.map((day, dayIndex) => (
                    <div key={day.day} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">

                        {/* Day Marker */}
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary text-primary-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 font-bold">
                            {day.day}
                        </div>

                        {/* Content Card */}
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card p-6 rounded-xl border border-border/50 shadow-sm hover:shadow-md transition-all">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-xl text-primary">{day.theme}</h3>
                            </div>

                            <div className="space-y-6">
                                {day.activities.map((activity, actIndex) => (
                                    <div key={activity.id} className="relative pl-4 border-l-2 border-primary/20 last:border-0">
                                        <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-primary" />
                                        <h4 className="font-semibold text-lg">{activity.name}</h4>
                                        <p className="text-sm text-muted-foreground mb-2">{activity.description}</p>

                                        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                                            <span className="flex items-center gap-1 bg-secondary px-2 py-1 rounded-md">
                                                <Clock className="w-3 h-3" /> {activity.duration}
                                            </span>
                                            <span className="flex items-center gap-1 bg-secondary px-2 py-1 rounded-md">
                                                <MapPin className="w-3 h-3" /> {activity.location}
                                            </span>
                                            {activity.cost && (
                                                <span className="flex items-center gap-1 bg-secondary px-2 py-1 rounded-md">
                                                    <Wallet className="w-3 h-3" /> {activity.cost}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
