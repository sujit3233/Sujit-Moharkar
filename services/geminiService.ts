
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AnalysisResult } from "../types";

const MODEL_NAME = 'gemini-3-flash-preview';

export class CivicAIClient {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async analyzeDocument(fileData: string, mimeType: string, language: string): Promise<AnalysisResult> {
    const response = await this.ai.models.generateContent({
      model: MODEL_NAME,
      contents: [
        {
          parts: [
            {
              inlineData: {
                data: fileData.split(',')[1],
                mimeType: mimeType,
              },
            },
            {
              text: `Analyze this official notice. Extract the key purpose and translate it into plain, simple language for an average citizen. 
              IMPORTANT: The entire analysis, including the title, summary, intent, action steps, and consequences must be written in ${language}. 
              Identify all required actions, deadlines, and potential consequences if ignored. Format the response as a valid JSON object.`,
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            intent: { type: Type.STRING },
            requiredActions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  step: { type: Type.STRING },
                  description: { type: Type.STRING },
                  priority: { type: Type.STRING },
                },
                required: ["step", "description", "priority"],
              },
            },
            deadline: { type: Type.STRING },
            urgency: { type: Type.STRING },
            consequences: { type: Type.STRING },
            contactDetails: { type: Type.STRING },
            confidenceScore: { type: Type.NUMBER },
          },
          required: ["title", "summary", "intent", "requiredActions", "deadline", "urgency", "consequences", "contactDetails", "confidenceScore"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    const result = JSON.parse(text) as AnalysisResult;

    // Validation for Document Title
    const MIN_TITLE_LENGTH = 3;
    if (!result.title || result.title.trim().length === 0) {
      throw new Error("The AI could not extract a valid title from this document. Please ensure the document is clear and readable.");
    }
    
    if (result.title.trim().length < MIN_TITLE_LENGTH) {
      throw new Error(`The detected document title ("${result.title}") is too short to be considered valid. Please provide a clearer scan.`);
    }

    return result;
  }

  async askFollowUp(question: string, context: AnalysisResult, language: string): Promise<string> {
    const chat = this.ai.chats.create({
      model: MODEL_NAME,
      config: {
        systemInstruction: `You are an expert civic advisor. Use the following document analysis to help the user understand their obligations. 
        Document Title: ${context.title}
        Intent: ${context.intent}
        Actions: ${JSON.stringify(context.requiredActions)}
        
        CRITICAL: Respond strictly in ${language}.
        Always be empathetic, clear, and reassuring. If a question is outside the scope of the document, advise them to contact the official department listed: ${context.contactDetails}.`,
      }
    });

    const response = await chat.sendMessage({ message: question });
    return response.text || "I'm sorry, I couldn't process that question.";
  }
}

export const civicClient = new CivicAIClient();
