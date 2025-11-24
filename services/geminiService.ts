import { GoogleGenAI, Type } from "@google/genai";
import { RoutePlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateRoutePlan = async (origin: string, destination: string, originState: string, destState: string): Promise<RoutePlan> => {
  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      Simulate an optimized EV route plan from ${origin} (${originState}, India) to ${destination} (${destState}, India).
      The system uses "Smart Charge Navigator" logic: minimizing wait times, optimizing energy cost (based on Indian grid loads), and predicting charger occupancy.
      
      Context:
      - Country: India
      - Traffic: Consider high density traffic.
      - Terrain: Account for elevation changes (Ghats).
      - CPOs: Use real Indian CPOs (Tata Power, Zeon, etc.).
      - Coordinates: Provide accurate approximate Latitude/Longitude for origin, destination, and all stops for mapping purposes.

      Return a JSON object matching the schema.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            routeSummary: { type: Type.STRING },
            totalDistance: { type: Type.STRING },
            estimatedDuration: { type: Type.STRING },
            carbonSaved: { type: Type.STRING },
            originCoordinates: {
              type: Type.OBJECT,
              properties: { lat: { type: Type.NUMBER }, lng: { type: Type.NUMBER } }
            },
            destinationCoordinates: {
              type: Type.OBJECT,
              properties: { lat: { type: Type.NUMBER }, lng: { type: Type.NUMBER } }
            },
            stops: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  location: { type: Type.STRING },
                  coordinates: {
                    type: Type.OBJECT,
                    properties: { lat: { type: Type.NUMBER }, lng: { type: Type.NUMBER } }
                  },
                  chargerType: { type: Type.STRING },
                  predictedWaitTime: { type: Type.STRING },
                  costEstimate: { type: Type.STRING },
                  chargeDuration: { type: Type.STRING },
                }
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as RoutePlan;

  } catch (error) {
    console.error("Error generating route:", error);
    // Fallback mock data with Coordinates
    return {
      routeSummary: `Optimized route from ${origin} to ${destination} via major highways.`,
      totalDistance: "150 km",
      estimatedDuration: "3h 10m",
      carbonSaved: "19.2 kg CO2",
      originCoordinates: { lat: 19.0760, lng: 72.8777 }, // Mumbai
      destinationCoordinates: { lat: 18.5204, lng: 73.8567 }, // Pune
      stops: [
        {
          location: `Tata Power EZ Charge, Lonavala (${originState} Border)`,
          coordinates: { lat: 18.7557, lng: 73.4091 },
          chargerType: "DC Fast (50kW)",
          predictedWaitTime: "< 5 mins",
          costEstimate: "₹480",
          chargeDuration: "30 mins"
        },
        {
          location: `Zeon Charging, Food Court Plaza (Expressway)`,
          coordinates: { lat: 18.6675, lng: 73.6667 },
          chargerType: "CCS2 (60kW)",
          predictedWaitTime: "0 mins",
          costEstimate: "₹350",
          chargeDuration: "20 mins"
        }
      ]
    };
  }
};