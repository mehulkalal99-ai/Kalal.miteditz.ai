import { GoogleGenAI, Type, Modality } from "@google/genai";
import { PlayerProfile, TriviaQuestion, FantasyPlayer } from './types';

// The API key must be obtained exclusively from the environment variable `process.env.API_KEY`.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This provides a clear error message for the developer if the API key is missing.
  throw new Error("API_KEY environment variable is not set. Please ensure it is configured in your environment.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

// A centralized error handler to provide more specific feedback to the user.
const getErrorMessage = (error: any): string => {
    console.error("Gemini API Error:", error);
    if (error.message.includes('API key not valid')) {
        return 'Error: The provided API Key is not valid. Please check your configuration.';
    }
    if (error.message.includes('fetch failed')) {
        return 'Network Error: Could not connect to the API. Please check your internet connection.';
    }
    if (error.message.includes('quota')) {
        return 'API Limit Reached: You have exceeded your request quota. Please try again later.';
    }
     if (error.message.includes('SAFETY')) {
        return 'Request blocked: The prompt was refused by the safety filter. Please modify your request.';
    }
    return 'An unexpected error occurred. Please try again.';
};


// Image Generation
export const generateImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '1:1',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      return response.generatedImages[0].image.imageBytes;
    }
    throw new Error('Image generation failed to produce an image.');
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const generateFusedImage = async (base64ImageData: string, mimeType: string, celebrityName: string, sportName: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          {
            text: `Fuse my image with the legendary ${sportName} star, ${celebrityName}. Blend our features in a dynamic and heroic style, as if we are a legendary duo. Make the resulting image powerful and inspiring.`,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    throw new Error("Photo fusion failed to produce an image.");

  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};


export const generateImageCaption = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text.trim().replace(/"/g, ''); // Clean up quotes
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

// Player Analysis
const playerProfileSchema = {
    type: Type.OBJECT,
    properties: {
        name: { type: Type.STRING },
        team: { type: Type.STRING },
        position: { type: Type.STRING },
        stats: {
            type: Type.OBJECT,
            description: "Key statistics for the player. Should include 3-5 relevant stats for the sport.",
            properties: {} 
        },
        analysis: { type: Type.STRING, description: "A brief analysis of the player's strengths and weaknesses." }
    },
    required: ['name', 'team', 'position', 'stats', 'analysis']
};

export const analyzePlayers = async (playerOne: string, playerTwo: string, sport: string): Promise<{ playerOne: PlayerProfile, playerTwo: PlayerProfile, verdict: string }> => {
    const prompt = `
        Analyze and compare two ${sport} players: ${playerOne} and ${playerTwo}.
        Provide their current or most famous team, position, a few key career statistics relevant to their sport, and a brief analysis of their play style.
        Finally, provide a concluding verdict on who might be considered the better player and why, acknowledging that it's a subjective debate.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        playerOne: playerProfileSchema,
                        playerTwo: playerProfileSchema,
                        verdict: { type: Type.STRING, description: "The final verdict comparing the two players." }
                    },
                    required: ['playerOne', 'playerTwo', 'verdict']
                }
            }
        });

        const jsonStr = response.text.trim();
        return JSON.parse(jsonStr);

    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
};

// Commentary Generation
export const generateCommentary = async (momentDescription: string, style: string, sport: string): Promise<string> => {
    const prompt = `
        Generate a sports commentary for a moment in ${sport}.
        The moment is: "${momentDescription}".
        The desired style is: "${style}".
        Make it sound authentic, exciting, and like a real sports broadcast. Do not include announcer names like "[Announcer 1]:". Just write the commentary.
    `;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text.trim();
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
};

// News Generation
export const generateNews = async (sport: string): Promise<string> => {
    const prompt = `
        Provide a summary of the latest news, top headlines, and trending stories in the world of ${sport}.
        Include any recent major game results, player news, or upcoming events. Present it as a concise news report.
    `;
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }],
            },
        });

        return response.text.trim();
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
};


// Trivia Generation
export const generateTriviaQuestion = async (sport: string): Promise<TriviaQuestion> => {
    const prompt = `
      Create a single, challenging but fair trivia question about the history or rules of ${sport}.
      Provide four multiple-choice options, one of which is the correct answer.
      Ensure the incorrect options are plausible but wrong.
    `;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        question: { type: Type.STRING },
                        options: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "An array of 4 possible answers."
                        },
                        answer: { type: Type.STRING, description: "The correct answer, which must be one of the provided options." }
                    },
                    required: ['question', 'options', 'answer']
                }
            }
        });
        const jsonStr = response.text.trim();
        const trivia: TriviaQuestion = JSON.parse(jsonStr);
        if (trivia.options.length !== 4 || !trivia.options.includes(trivia.answer)) {
          console.warn("Model generated invalid trivia, retrying...", trivia);
          return generateTriviaQuestion(sport);
        }
        return trivia;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
};

// Hall of Fame Generation
export const generateHallOfFame = async (sport: string): Promise<string> => {
    const prompt = `
        Create a "Hall of Fame" entry for the sport of ${sport}.
        Select 3-5 of the most iconic and legendary players in the sport's history.
        For each player, provide a brief, powerful paragraph summarizing their career, impact, and why they are considered a legend.
        Format the entire response as a single block of text with clear headings for each player.
    `;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
        });
        return response.text.trim();
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
};

// Fantasy Team Builder
export const generateFantasyTeam = async (sport: string, constraints: string): Promise<FantasyPlayer[]> => {
    const prompt = `
      Act as a fantasy sports expert for ${sport}.
      Build a fantasy team based on the following constraints: "${constraints}".
      Your team should consist of 5-7 key players in valid positions for the sport.
      For each player, provide their name, position, and a brief rationale for their selection.
    `;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                      team: {
                        type: Type.ARRAY,
                        description: "The list of selected players for the fantasy team.",
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            name: { type: Type.STRING },
                            position: { type: Type.STRING },
                            rationale: { type: Type.STRING }
                          },
                          required: ["name", "position", "rationale"]
                        }
                      }
                    },
                    required: ["team"]
                }
            }
        });
        const jsonStr = response.text.trim();
        const result = JSON.parse(jsonStr);
        return result.team;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
};
