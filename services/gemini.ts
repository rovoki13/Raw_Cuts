
import { GoogleGenAI, Type } from "@google/genai";
import { Movie, ReviewDetails } from "../types";

// Initialize Gemini Client
// process.env.API_KEY is injected by the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const searchMovies = async (query: string): Promise<Movie[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Find movies that match this query: "${query}". 
      
      If the query is generic (e.g., "action", "80s"), provide a diverse selection of 6-8 movies.
      
      If the query refers to a specific movie, character, director, or cast member, make sure to include the relevant movie(s) as the primary results, even if there's only 1 or 2 matching movies. Do not fail if you can't find 6-8 movies; return as many as match (minimum 1, maximum 8).
      
      Example matches:
      - If the user searches for "dhurandhar", they are referring to:
        1. The legendary character "Inspector Dhurandhar Bhatawdekar" from the classic Bollywood film "Gol Maal" (1979).
        2. The Marathi comedy film "Dhurandhar Bhatawdekar" (2015).
        3. The upcoming high-octane action thriller film tentatively titled "Dhurandhar" (expected 2025/2026), directed by Aditya Dhar and starring Ranveer Singh, Sanjay Dutt, Akshaye Khanna, R. Madhavan, and Arjun Rampal.
        Include all three of these in your results so the user gets a comprehensive database search.
      
      Return a JSON array of matching movies.
      Write the short_synopsis in a sarcastic, conversational tone, like you're texting a friend.
      IMPORTANT: NO SPOILERS. Do not reveal twists.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              year: { type: Type.STRING },
              director: { type: Type.STRING },
              short_synopsis: { type: Type.STRING, description: "A sarcastic, 10-word summary. No spoilers." },
            },
            required: ["title", "year", "director", "short_synopsis"],
          },
        },
      },
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as Movie[];
  } catch (error) {
    console.error("Search failed:", error);
    return [];
  }
};

export const getMovieReview = async (title: string): Promise<ReviewDetails | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Review the movie "${title}" like you're talking to a friend at a bar. 
      Be sarcastic, funny, direct, and cut the academic analysis. 
      If it's good, say it. If it's trash, roast it. 
      Keep the language casual and punchy.
      CRITICAL: DO NOT SPOIL THE ENDING OR MAJOR PLOT TWISTS. Do not reveal the final act or secret identities.
      Also recommend 3 similar movies.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING, description: "A casual, sarcastic paragraph reviewing the film. No spoilers." },
            pros: { type: Type.ARRAY, items: { type: Type.STRING } },
            cons: { type: Type.ARRAY, items: { type: Type.STRING } },
            verdict: { type: Type.STRING, description: "A final sarcastic one-liner. No spoilers." },
            similar_movies: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  year: { type: Type.STRING },
                  director: { type: Type.STRING },
                  short_synopsis: { type: Type.STRING, description: "A sarcastic, tiny summary. No spoilers." },
                },
                required: ["title", "year", "director", "short_synopsis"],
              },
            },
          },
          required: ["title", "summary", "pros", "cons", "verdict", "similar_movies"],
        },
      },
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as ReviewDetails;
  } catch (error) {
    console.error("Review generation failed:", error);
    return null;
  }
};

export const getInitialSuggestions = async (): Promise<Movie[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `List 6 cult classic movies known for their distinct visual style or controversial nature.
      Write the synopsis in a sarcastic, bored, or overly enthusiastic tone.
      NO SPOILERS.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              year: { type: Type.STRING },
              director: { type: Type.STRING },
              short_synopsis: { type: Type.STRING, description: "A sarcastic, 10-word summary. No spoilers." },
            },
            required: ["title", "year", "director", "short_synopsis"],
          },
        },
      },
    });
    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as Movie[];
  } catch (error) {
    // Fallback if API fails initially
    return [
      { title: "Eraserhead", year: "1977", director: "David Lynch", short_synopsis: "Weird baby, great hair. Unsettling." },
      { title: "Tetsuo: The Iron Man", year: "1989", director: "Shinya Tsukamoto", short_synopsis: "Man turns into scrap metal. Don't ask." },
    ];
  }
}

export const getMoviesByMood = async (mood: string): Promise<Movie[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Recommend 6-8 movies that embody the mood: "${mood}".
      Focus on intense, stylistic, or raw cinema (cult, indie, or classic).
      Avoid generic blockbusters.
      Write the synopsis in a sarcastic, casual manner.
      NO SPOILERS.
      Return a JSON array.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              year: { type: Type.STRING },
              director: { type: Type.STRING },
              short_synopsis: { type: Type.STRING, description: "A sarcastic, 10-word summary. No spoilers." },
            },
            required: ["title", "year", "director", "short_synopsis"],
          },
        },
      },
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as Movie[];
  } catch (error) {
    console.error("Mood search failed:", error);
    return [];
  }
};
