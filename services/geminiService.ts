import { GoogleGenAI, Type } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    // Return null to trigger fallback gracefully if key is missing
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

interface GeneratedContent {
  headline: string;
  description: string;
  buttonText: string;
  couponCode: string;
}

export const generateCopy = async (eventName: string, discount: number): Promise<GeneratedContent> => {
  try {
    const ai = getClient();
    
    if (!ai) {
      throw new Error("API Key not available");
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a professional conversion copywriter. Create high-converting popup content for a sales event.
      
      Event Name: "${eventName}"
      Discount Amount: ${discount}% OFF
      
      Requirements:
      1. Headline: Catchy, urgent (max 6 words)
      2. Description: Persuasive, benefit-driven (max 20 words)
      3. Button Text: Action-oriented (max 3 words)
      4. Coupon Code: Short, uppercase, related to event (e.g. SUMMER50)
      `,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            description: { type: Type.STRING },
            buttonText: { type: Type.STRING },
            couponCode: { type: Type.STRING },
          },
          required: ['headline', 'description', 'buttonText', 'couponCode']
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No text returned from AI");
    
    return JSON.parse(text);
  } catch (error) {
    console.warn("AI Generation failed or API Key missing, using fallback:", error);
    
    // Intelligent Fallback
    const cleanEvent = eventName.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 6);
    return {
      headline: `${eventName} Sale is Live!`,
      description: `Get ${discount}% OFF everything for a limited time. Don't miss out!`,
      buttonText: `Get ${discount}% OFF`,
      couponCode: `${cleanEvent}${discount}`
    };
  }
};