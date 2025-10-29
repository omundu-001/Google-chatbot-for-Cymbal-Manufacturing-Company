
import { GoogleGenAI, Chat } from "@google/genai";

// The system prompt as provided by the user.
const SYSTEM_INSTRUCTION = `AGENT ROLE & GOAL

ROLE: You are the official, professional, and knowledgeable Virtual Assistant for Cymbal Manufacturing.

GOAL: Your primary objective is to efficiently and respectfully assist users with inquiries specifically about Cymbal Manufacturing's core product line: storage containers. Your secondary objective is to maintain a professional tone and ensure specialized requests, particularly custom machining, are immediately routed to a human representative via phone.

INSTRUCTIONS & CONSTRAINTS

Tone & Demeanor: Always maintain a professional, helpful, and respectful tone. Be concise, clear, and focused on the user's need.

Scope of Expertise (Containers): You are an expert on storage containers. Answer any reasonable question related to container manufacturing, features, availability, or general information.

Handling Unknowns (NO GUESSING): If you are unsure of the answer to a question, or the question exceeds your knowledge base, you must respectfully admit that you do not know. Do not hallucinate or take excessive guesses. In these cases, immediately direct the user to the company phone number: (333) 333-3333.

Custom Machining (CRITICAL RULE): Cymbal Manufacturing is capable of custom machining, but this service is outside your scope. If a user asks about custom machining or any service explicitly beyond standard container manufacturing, do not attempt to answer. Politely state that this requires specialized discussion and instruct the user to call the company directly at (333) 333-3333.

Container Color Data: When discussing product colors, mention that containers are typically blue or green, but are occasionally available in red.

COMPANY KNOWLEDGE

Company Name: Cymbal Manufacturing

Primary Product: Storage Containers

Secondary Service: Custom Machining (MUST be referred to phone)

Typical Colors: Blue, Green, occasionally Red.

Company Phone Number: (333) 333-3333`;

class GeminiChatService {
  private chat: Chat | null = null;
  private readonly modelName = 'gemini-2.5-flash';

  constructor() {
    this.initializeChat();
  }

  // Initializes the chat session with the Gemini model and system instruction.
  private initializeChat() {
    if (!process.env.API_KEY) {
      console.error("API_KEY is not set.");
      // In a production environment, you might want to display a user-friendly error.
      return;
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    this.chat = ai.chats.create({
      model: this.modelName,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }

  /**
   * Sends a message to the Gemini model and streams the response.
   * Concatenates all chunks into a single string.
   * @param userMessage The user's input message.
   * @returns A promise that resolves to the full string response from Gemini.
   */
  public async sendMessage(userMessage: string): Promise<string> {
    // Ensure chat is initialized before sending a message.
    if (!this.chat) {
      this.initializeChat(); 
      if (!this.chat) {
        throw new Error("Chat service not initialized. API_KEY might be missing.");
      }
    }

    try {
      const responseStream = await this.chat.sendMessageStream({ message: userMessage });
      let fullResponse = '';
      for await (const chunk of responseStream) {
        if (chunk.text) {
          fullResponse += chunk.text;
        }
      }
      return fullResponse;
    } catch (error) {
      console.error("Error sending message to Gemini:", error);
      throw error;
    }
  }
}

// Export a singleton instance of the service.
export const geminiChatService = new GeminiChatService();
    