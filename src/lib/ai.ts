import { Itinerary, TripRequest } from "@/types";

const OPENROUTER_API_KEY = (process.env.OPENROUTER_API_KEY || "").trim();
const BASE_URL = "https://openrouter.ai/api/v1/chat/completions";

export async function generateItinerary(request: TripRequest): Promise<Itinerary> {
    if (!OPENROUTER_API_KEY) {
        console.warn("OPENROUTER_API_KEY is not set. Using mock data.");
        return mockItinerary(request);
    }

    const prompt = `
    Create a ${request.days}-day travel itinerary for ${request.destination}.
    Start Date: ${request.startDate || "Not specified"}.
    Budget: ${request.budget}.
    Interests: ${request.interests.join(", ")}.
    
    IMPORTANT: 
    1. Provide at least 5 distinct activities per day.
    2. Consider the season and weather for the given dates (e.g., indoor activities for winter/rainy seasons, outdoor for summer).
    3. If the start date is provided, ensure the activities are appropriate for that specific time of year.
    
    Return ONLY a valid JSON object with the following structure:
    {
      "title": "Trip Title",
      "destination": "${request.destination}",
      "duration": ${request.days},
      "budget": "${request.budget}",
      "summary": "Brief summary of the trip including seasonal considerations",
      "days": [
        {
          "day": 1,
          "date": "YYYY-MM-DD", 
          "theme": "Day Theme",
          "activities": [
            {
              "id": "unique-id",
              "name": "Activity Name",
              "description": "Activity Description",
              "location": "Address or Area",
              "duration": "2 hours",
              "cost": "Estimated cost",
              "type": "sightseeing"
            }
          ]
        }
      ]
    }
  `;

    try {
        const response = await fetch(BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${OPENROUTER_API_KEY}`
            },
            body: JSON.stringify({
                "X-Title": "HappyHop Planner",
                model: "x-ai/grok-4.1-fast:free",
                messages: [
                    { role: "system", content: "You are a helpful travel assistant. You respond only in valid JSON." },
                    { role: "user", content: prompt },
                ],
                temperature: 0.7,
            }),
        });

        if (!response.ok) {
            const errorBody = await response.text();
            console.error("AI API Error Body:", errorBody);
            throw new Error(`AI API Error: ${response.status} ${response.statusText} - ${errorBody}`);
        }

        const data = await response.json();
        const content = data.choices[0].message.content;

        // Simple cleanup to ensure we get just the JSON
        const jsonStr = content.replace(/```json\n?|\n?```/g, "").trim();
        return JSON.parse(jsonStr);

    } catch (error) {
        console.error("Failed to generate itinerary:", error);
        return mockItinerary(request);
    }
}

function mockItinerary(request: TripRequest): Itinerary {
    return {
        title: `Mock Trip to ${request.destination}`,
        destination: request.destination,
        duration: request.days,
        budget: request.budget,
        summary: "This is a mock itinerary because no API key was provided.",
        days: Array.from({ length: request.days }).map((_, i) => ({
            day: i + 1,
            theme: "Exploration",
            activities: [
                {
                    id: `day-${i + 1}-1`,
                    name: "City Center Walk",
                    description: "Walk around the city center and see the sights.",
                    location: "City Center",
                    duration: "2 hours",
                    cost: "Free",
                    type: "sightseeing",
                },
                {
                    id: `day-${i + 1}-2`,
                    name: "Local Lunch",
                    description: "Enjoy local cuisine.",
                    location: "Downtown",
                    duration: "1.5 hours",
                    cost: "$$",
                    type: "food",
                },
            ],
        })),
    };
}
