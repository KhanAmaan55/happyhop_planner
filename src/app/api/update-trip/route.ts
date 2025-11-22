import { NextResponse } from "next/server";
import { generateItinerary } from "@/lib/ai"; // We can reuse the AI logic or create a specific update function
import { Itinerary } from "@/types";

// Reusing the AI client but with a different prompt strategy would be ideal.
// For simplicity, I'll add an update function to lib/ai.ts later, 
// but for now, let's mock the update or reuse the generate function with a modified prompt.

// Actually, let's update lib/ai.ts to support updates first. 
// But since I can't edit multiple files in one step easily without context, 
// I'll implement the handler here assuming a new function `updateItinerary` exists or I'll implement it here.

const OPENROUTER_API_KEY = (process.env.OPENROUTER_API_KEY || "").trim();
const BASE_URL = "https://openrouter.ai/api/v1/chat/completions";

export async function POST(request: Request) {
    try {
        const { currentItinerary, userRequest } = await request.json();

        if (!currentItinerary || !userRequest) {
            return NextResponse.json(
                { error: "Current itinerary and request are required" },
                { status: 400 }
            );
        }

        if (!OPENROUTER_API_KEY) {
            // Mock update
            console.warn("OPENROUTER_API_KEY is not set. Using mock update.");
            const updated = { ...currentItinerary };
            updated.summary += ` (Updated: ${userRequest})`;
            return NextResponse.json(updated);
        }

        const prompt = `
      Current Itinerary: ${JSON.stringify(currentItinerary)}
      
      User Request: "${userRequest}"
      
      Modify the itinerary based on the user's request.
      Consider the season and weather if implied by the request or original dates.
      Return ONLY the valid JSON of the updated itinerary.
      Keep the same structure.
    `;

        const response = await fetch(BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-Title": "HappyHop Planner",
                "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
            },
            body: JSON.stringify({
                model: "x-ai/grok-4.1-fast:free",
                messages: [
                    { role: "system", content: "You are a helpful travel assistant. You respond only in valid JSON." },
                    { role: "user", content: prompt },
                ],
                temperature: 0.7,
            }),
        });

        if (!response.ok) {
            throw new Error(`AI API Error: ${response.statusText}`);
        }

        const data = await response.json();
        const content = data.choices[0].message.content;
        const jsonStr = content.replace(/```json\n?|\n?```/g, "").trim();

        return NextResponse.json(JSON.parse(jsonStr));

    } catch (error) {
        console.error("Error in update-trip API:", error);
        return NextResponse.json(
            { error: "Failed to update itinerary" },
            { status: 500 }
        );
    }
}
