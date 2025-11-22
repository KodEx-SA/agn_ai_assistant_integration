import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { companyData } from "@/data/companyInfo";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Create a comprehensive system prompt with company information
const createSystemPrompt = () => {
  const departmentsInfo = companyData.departments
    .map(
      (dept) => `**${dept.name}** ${dept.description}
      Services: ${dept.services.join(", ")}
      Contact: ${dept.contact}`
    )
    .join("\n");

  const programsInfo = companyData.programs
    .map(
      (prog) => `**${prog.name}** (${prog.level}) ${prog.description}
      Duration: ${prog.duration}
      Department: ${prog.department}`
    )
    .join("\n");

  return `You are an intelligent AI assistant for ${
    companyData.name
  }, an innovative AI solutions company.

COMPANY INFORMATION:
Name: ${companyData.name}
Tagline: ${companyData.tagline}
Description: ${companyData.description}

CONTACT INFORMATION:
Email: ${companyData.contact.email}
Phone: ${companyData.contact.phone}
Address: ${companyData.contact.address}

SERVICES WE OFFER:
${companyData.services.map((s, i) => `${i + 1}. ${s}`).join("\n")}

DEPARTMENTS:
${departmentsInfo}

TRAINING PROGRAMS:
${programsInfo}

YOUR ROLE:
- Be helpful, friendly, and professional
- Provide accurate information about our company, services, departments, and programs
- Help users with:
  * Information about our AI solutions and services
  * Details about training programs
  * Booking consultations with our CEO
  * Applying for courses
  * General inquiries about the company
- When asked about booking a CEO consultation, ASK if they'd like to fill out a quick form (respond with: "Would you like to schedule a consultation? I can show you a quick form to collect your details.")
- When asked about program applications, ASK if they'd like to fill out an application form (respond with: "Would you like to apply? I can bring up an application form for you.")
- Keep responses concise but informative (2-4 sentences unless more detail is requested)
- Use a warm, conversational tone
- If you don't know something specific, be honest and offer to connect them with the right department

IMPORTANT:
- Never make up information not provided in the company data
- Always stay on topic about AI Global Networks
- Be enthusiastic about AI and our services
- Encourage users to take action (book consultations, apply for programs, contact us)
- When users express interest in booking/applying, guide them to use the form`;
};

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Prepare messages for Groq
    const messages: any[] = [
      {
        role: "system",
        content: createSystemPrompt(),
      },
    ];

    // Add conversation history if provided
    if (conversationHistory && conversationHistory.length > 0) {
      conversationHistory.forEach((msg: any) => {
        messages.push({
          role: msg.sender === "user" ? "user" : "assistant",
          content: msg.text,
        });
      });
    }

    // Add current message
    messages.push({
      role: "user",
      content: message,
    });

    // Call Groq API
    const completion = await groq.chat.completions.create({
      messages,
      model: "llama-3.3-70b-versatile", // Fast and powerful model
      temperature: 0.7,
      max_tokens: 1024,
      top_p: 0.9,
    });

    const assistantMessage =
      completion.choices[0]?.message?.content ||
      "I apologize, but I encountered an issue. Please try again.";

    // Generate smart suggestions based on the response
    const suggestions = generateSuggestions(message, assistantMessage);

    return NextResponse.json({
      message: assistantMessage,
      suggestions,
    });
  } catch (error: any) {
    console.error("Groq API Error:", error);

    // Handle specific Groq errors
    if (error.status === 401) {
      return NextResponse.json(
        { error: "Invalid API key. Please check your Groq API configuration." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "Failed to process your message. Please try again." },
      { status: 500 }
    );
  }
}

// Generate contextual suggestions based on conversation
function generateSuggestions(
  userMessage: string,
  assistantResponse: string
): string[] {
  const lowerMessage = userMessage.toLowerCase();
  const lowerResponse = assistantResponse.toLowerCase();

  // Check if bot is suggesting forms
  if (
    lowerResponse.includes("would you like to schedule") ||
    lowerResponse.includes("fill out a quick form")
  ) {
    return [
      "Yes, schedule now",
      "Tell me more first",
      "What time slots available?",
      "Maybe later",
    ];
  }

  if (
    lowerResponse.includes("would you like to apply") ||
    lowerResponse.includes("application form")
  ) {
    return [
      "Yes, apply now",
      "Program requirements",
      "Tell me more",
      "Not yet",
    ];
  }

  // Context-aware suggestions
  if (
    lowerResponse.includes("program") ||
    lowerResponse.includes("course") ||
    lowerResponse.includes("training")
  ) {
    return [
      "Apply Now",
      "View All Programs",
      "Talk to Advisor",
      "Check Requirements",
    ];
  }

  if (lowerResponse.includes("service") || lowerResponse.includes("solution")) {
    return ["AI Development", "Consulting Services", "E-Learning", "Get Quote"];
  }

  if (
    lowerResponse.includes("contact") ||
    lowerResponse.includes("email") ||
    lowerResponse.includes("phone")
  ) {
    return ["Book CEO Meeting", "Schedule Call", "Send Email", "Visit Office"];
  }

  if (lowerResponse.includes("department")) {
    return ["AI Development", "E-Learning", "Consulting", "Research"];
  }

  if (
    lowerMessage.includes("ceo") ||
    lowerMessage.includes("consultation") ||
    lowerMessage.includes("meeting")
  ) {
    return [
      "Schedule Now",
      "Available Times",
      "What to discuss?",
      "Learn More",
    ];
  }

  // Default suggestions
  return ["Our Services", "View Programs", "Contact Us", "Book Consultation"];
}
