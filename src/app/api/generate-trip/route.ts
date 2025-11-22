import { NextResponse } from "next/server";
import { generateItinerary } from "@/lib/ai";
import { TripRequest } from "@/types";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const tripRequest: TripRequest = body;

        if (!tripRequest.destination || !tripRequest.days) {
            return NextResponse.json(
                { error: "Destination and days are required" },
                { status: 400 }
            );
        }

        const itinerary = await generateItinerary(tripRequest);
        return NextResponse.json(itinerary);
    } catch (error) {
        console.error("Error in generate-trip API:", error);
        return NextResponse.json(
            { error: "Failed to generate itinerary" },
            { status: 500 }
        );
    }
}
