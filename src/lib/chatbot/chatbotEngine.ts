import { ChatIntent, ChatbotResponse } from "@/types";
import { companyData, knowledgeBase } from "@/data/companyInfo";

export class ChatbotEngine {
  // Detect user intent from message
  private detectIntent(message: string): ChatIntent {
    const lowerMessage = message.toLowerCase();

    // Greeting patterns
    if (
      /(hello|hi|hey|greetings|good morning|good afternoon)/i.test(lowerMessage)
    ) {
      return "greeting";
    }

    // Services queries
    if (
      /(service|what do you do|what can you do|offer|provide)/i.test(
        lowerMessage
      )
    ) {
      return "services";
    }

    // Department queries
    if (/(department|team|division|unit)/i.test(lowerMessage)) {
      return "departments";
    }

    // Program/Course queries
    if (/(program|course|training|learn|class|education)/i.test(lowerMessage)) {
      return "programs";
    }

    // Booking/Consultation queries
    if (
      /(book|schedule|appointment|meet|ceo|consultation|talk to)/i.test(
        lowerMessage
      )
    ) {
      return "booking";
    }

    // Application queries
    if (
      /(apply|application|enroll|register|sign up|join)/i.test(lowerMessage)
    ) {
      return "application";
    }

    // Contact queries
    if (/(contact|email|phone|address|reach|location)/i.test(lowerMessage)) {
      return "contact";
    }

    // About company queries
    if (
      /(about|who are you|what is|tell me about|company|organization)/i.test(
        lowerMessage
      )
    ) {
      return "about";
    }

    return "unknown";
  }

  // Generate response based on intent
  private generateResponse(
    intent: ChatIntent,
    message: string
  ): ChatbotResponse {
    switch (intent) {
      case "greeting":
        return {
          message:
            knowledgeBase.greetings[
              Math.floor(Math.random() * knowledgeBase.greetings.length)
            ],
          intent,
          suggestions: [
            "Our Services",
            "View Programs",
            "Book Consultation",
            "Contact Us",
          ],
        };

      case "services":
        const servicesList = companyData.services
          .map((s, i) => `${i + 1}. ${s}`)
          .join("\n");
        return {
          message: `We offer a comprehensive range of AI solutions:\n\n${servicesList}\n\nWould you like to know more about any specific service?`,
          intent,
          suggestions: [
            "AI Development",
            "E-Learning Programs",
            "Consulting Services",
          ],
        };

      case "departments":
        const deptList = companyData.departments
          .map((d) => `**${d.name}**\n${d.description}`)
          .join("\n\n");
        return {
          message: `Our company is organized into specialized departments:\n\n${deptList}\n\nWhich department interests you?`,
          intent,
          suggestions: companyData.departments.slice(0, 3).map((d) => d.name),
        };

      case "programs":
        const programList = companyData.programs
          .map(
            (p) =>
              `**${p.name}** (${p.level})\n${p.description}\nDuration: ${p.duration}`
          )
          .join("\n\n");
        return {
          message: `We offer several training programs:\n\n${programList}\n\nWould you like to apply for any program?`,
          intent,
          suggestions: ["Apply Now", "View All Programs", "Talk to Advisor"],
        };

      case "booking":
        return {
          message:
            knowledgeBase.ceoBooking +
            "\n\nTo proceed with booking, please provide:\n- Your full name\n- Email address\n- Preferred date and time\n- Brief description of discussion topic",
          intent,
          requiresAction: true,
          actionType: "booking",
          suggestions: ["Schedule Now", "Learn More First"],
        };

      case "application":
        return {
          message:
            knowledgeBase.applicationProcess +
            "\n\nAvailable programs:\n" +
            companyData.programs
              .map((p, i) => `${i + 1}. ${p.name}`)
              .join("\n"),
          intent,
          requiresAction: true,
          actionType: "application",
          suggestions: companyData.programs.slice(0, 3).map((p) => p.name),
        };

      case "contact":
        return {
          message: `You can reach us through:\n\n📧 Email: ${companyData.contact.email}\n📞 Phone: ${companyData.contact.phone}\n📍 Address: ${companyData.contact.address}\n\nWe typically respond within 24 hours!`,
          intent,
          suggestions: ["Book Consultation", "View Services"],
        };

      case "about":
        return {
          message: `${knowledgeBase.about}\n\nWe serve clients across various industries with our specialized departments and innovative solutions. Would you like to know more about our services or programs?`,
          intent,
          suggestions: ["Our Services", "View Programs", "Contact Us"],
        };

      case "unknown":
      default:
        return {
          message: knowledgeBase.defaultResponse,
          intent: "unknown",
          suggestions: [
            "Our Services",
            "View Programs",
            "Book Consultation",
            "About Us",
          ],
        };
    }
  }

  // Main method to process user message
  public async processMessage(message: string): Promise<ChatbotResponse> {
    // Simulate processing delay for natural feel
    await new Promise((resolve) =>
      setTimeout(resolve, 500 + Math.random() * 500)
    );

    const intent = this.detectIntent(message);
    return this.generateResponse(intent, message);
  }

  // Handle suggestion clicks
  public async handleSuggestion(suggestion: string): Promise<ChatbotResponse> {
    return this.processMessage(suggestion);
  }

  // Get initial welcome message
  public getWelcomeMessage(): ChatbotResponse {
    return {
      message: `Welcome to ${companyData.name}! \n\n${companyData.tagline}\n\nI'm your AI assistant. I can help you with:\n• Information about our services\n• Details on training programs\n• Booking consultations\n• Applying for courses\n\nHow can I assist you today?`,
      intent: "greeting",
      suggestions: [
        "View Services",
        "Our Programs",
        "Book CEO Meeting",
        "Contact Info",
      ],
    };
  }
}

// Export singleton instance
export const chatbot = new ChatbotEngine();
