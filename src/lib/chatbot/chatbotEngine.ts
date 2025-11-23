import { ChatIntent, ChatbotResponse, Message } from "@/types";
import { companyData } from "@/data/companyInfo";

export class ChatbotEngine {
  private conversationHistory: Message[] = [];

  // Call the API route for AI-powered responses
  public async processMessage(
    message: string,
    history: Message[],
    modelId: string = "llama-3.3-70b"
  ): Promise<ChatbotResponse> {
    try {
      // Update conversation history
      this.conversationHistory = history;

      // Call our API route
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          conversationHistory: history.slice(-6), // Send last 6 messages for context
          modelId, // Pass selected model
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      return {
        message: data.message,
        intent: this.detectIntent(message),
        suggestions: data.suggestions || this.getDefaultSuggestions(),
        requiresAction: this.checkIfActionRequired(data.message),
      };
    } catch (error) {
      console.error("Chatbot Error:", error);

      // Fallback to basic response
      return this.getFallbackResponse(message);
    }
  }

  // Detect user intent (kept for internal tracking)
  private detectIntent(message: string): ChatIntent {
    const lowerMessage = message.toLowerCase();

    if (
      /(hello|hi|hey|greetings|good morning|good afternoon)/i.test(lowerMessage)
    ) {
      return "greeting";
    }
    if (
      /(service|what do you do|what can you do|offer|provide)/i.test(
        lowerMessage
      )
    ) {
      return "services";
    }
    if (/(department|team|division|unit)/i.test(lowerMessage)) {
      return "departments";
    }
    if (/(program|course|training|learn|class|education)/i.test(lowerMessage)) {
      return "programs";
    }
    if (
      /(book|schedule|appointment|meet|ceo|consultation|talk to)/i.test(
        lowerMessage
      )
    ) {
      return "booking";
    }
    if (
      /(apply|application|enroll|register|sign up|join)/i.test(lowerMessage)
    ) {
      return "application";
    }
    if (/(contact|email|phone|address|reach|location)/i.test(lowerMessage)) {
      return "contact";
    }
    if (
      /(about|who are you|what is|tell me about|company|organization)/i.test(
        lowerMessage
      )
    ) {
      return "about";
    }
    return "unknown";
  }

  // Check if response requires user action
  private checkIfActionRequired(message: string): boolean {
    const actionKeywords = [
      "please provide",
      "need your",
      "share your",
      "tell me your",
      "what is your",
      "would you like to provide",
    ];

    return actionKeywords.some((keyword) =>
      message.toLowerCase().includes(keyword)
    );
  }

  // Get default suggestions
  private getDefaultSuggestions(): string[] {
    return ["Our Services", "View Programs", "Book Consultation", "Contact Us"];
  }

  // Fallback response when API fails
  private getFallbackResponse(message: string): ChatbotResponse {
    const intent = this.detectIntent(message);

    let fallbackMessage = `I'm here to help! I can provide information about ${companyData.name}'s services, training programs, and how to get in touch with us. What would you like to know?`;

    if (intent === "services") {
      fallbackMessage = `We offer a range of AI solutions including: ${companyData.services
        .slice(0, 3)
        .join(
          ", "
        )}, and more. Would you like details on any specific service?`;
    } else if (intent === "programs") {
      fallbackMessage = `We have several training programs available. Our most popular ones are: ${companyData.programs
        .map((p) => p.name)
        .join(", ")}. Which interests you?`;
    } else if (intent === "contact") {
      fallbackMessage = `You can reach us at ${companyData.contact.email} or call ${companyData.contact.phone}. We're always happy to hear from you!`;
    }

    return {
      message: fallbackMessage,
      intent,
      suggestions: this.getDefaultSuggestions(),
    };
  }

  // Get initial welcome message
  public getWelcomeMessage(): ChatbotResponse {
    return {
      message: `Welcome to ${companyData.name}! 👋\n\nI'm your AI-powered assistant, ready to help you with:\n\n• Information about our AI solutions\n• Details on training programs\n• Booking CEO consultations\n• Course applications\n• General inquiries\n\nHow can I assist you today?`,
      intent: "greeting",
      suggestions: [
        "View Services",
        "Our Programs",
        "Book CEO Meeting",
        "Contact Info",
      ],
    };
  }

  // Handle suggestion clicks
  public async handleSuggestion(
    suggestion: string,
    history: Message[],
    modelId: string = "llama-3.3-70b"
  ): Promise<ChatbotResponse> {
    return this.processMessage(suggestion, history, modelId);
  }
}

// Export singleton instance
export const chatbot = new ChatbotEngine();
