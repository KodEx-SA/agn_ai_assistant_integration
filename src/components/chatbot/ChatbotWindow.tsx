"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minimize2, RotateCcw } from "lucide-react";
import { Message } from "@/types";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { chatbot } from "@/lib/chatbot/chatbotEngine";
import { generateId } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { BookingForm, BookingFormData } from "./BookingForm";
import { ApplicationForm, ApplicationFormData } from "./ApplicationForm";
import { ChatbotIcon } from "./ChatbotIcon";
// import { companyData } from "@/data/companyInfo";

interface ChatbotWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChatbotWindow: React.FC<ChatbotWindowProps> = ({
  isOpen,
  onClose,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      try {
        const welcomeResponse = chatbot.getWelcomeMessage();
        const welcomeMessage: Message = {
          id: generateId(),
          text: welcomeResponse.message,
          sender: "bot",
          timestamp: new Date(),
        };
        setMessages([welcomeMessage]);
        setSuggestions(welcomeResponse.suggestions || []);
      } catch (error) {
        console.error("Error initializing chatbot:", error);
        // Fallback welcome message
        const fallbackMessage: Message = {
          id: generateId(),
          text: "Welcome to AI Global Networks! How can I help you today?",
          sender: "bot",
          timestamp: new Date(),
        };
        setMessages([fallbackMessage]);
        setSuggestions(["Our Services", "View Programs", "Contact Us"]);
      }
    }
  }, [isOpen, messages.length]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async (text: string) => {
    // Check if user wants to fill a form
    const lowerText = text.toLowerCase();
    if (
      (lowerText.includes("schedule") ||
        lowerText.includes("book") ||
        lowerText.includes("meeting") ||
        lowerText.includes("ceo")) &&
      (lowerText.includes("yes") ||
        lowerText.includes("sure") ||
        lowerText.includes("of course") ||
        lowerText === "schedule now" ||
        lowerText === "book ceo meeting")
    ) {
      setShowBookingForm(true);
      return;
    }

    if (
      (lowerText.includes("apply") ||
        lowerText.includes("enroll") ||
        lowerText.includes("register")) &&
      (lowerText.includes("yes") ||
        lowerText.includes("sure") ||
        lowerText.includes("of course") ||
        lowerText === "apply now")
    ) {
      setShowApplicationForm(true);
      return;
    }

    // Add user message
    const userMessage: Message = {
      id: generateId(),
      text,
      sender: "user",
      timestamp: new Date(),
    };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setSuggestions([]);

    // Show typing indicator
    setIsTyping(true);

    try {
      // Get bot response with conversation history
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
          conversationHistory: updatedMessages.slice(-6),
          modelId: "llama-3.3-70b",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response!");
      }

      const data = await response.json();

      // Add bot message
      const botMessage: Message = {
        id: generateId(),
        text: data.message,
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
      setSuggestions(
        data.suggestions || ["Our Services", "View Programs", "Contact Us"]
      );
    } catch (error) {
      const errorMessage: Message = {
        id: generateId(),
        text: "Sorry, I encountered an error. Please try again.",
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleBookingSubmit = (data: BookingFormData) => {
    setShowBookingForm(false);

    // Add user message with booking details
    const userMessage: Message = {
      id: generateId(),
      text: `I'd like to schedule a consultation:\n\nName: 
      ${data.name}\nEmail: ${data.email}\nDate: ${data.date}\nTime: ${data.time}\nTopic: ${data.topic}`,
      sender: "user",
      timestamp: new Date(),
    };

    // Add confirmation message
    const botMessage: Message = {
      id: generateId(),

      text: `Perfect! I've received your consultation request for ${data.date} at ${data.time}. 
      Our team will reach out to ${data.email} within 24 hours to confirm your meeting with our CEO.
      We're looking forward to discussing "${data.topic}" with you!`,

      sender: "bot",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setSuggestions(["Our Services", "View Programs", "Contact Info"]);
  };

  const handleApplicationSubmit = (data: ApplicationFormData) => {
    setShowApplicationForm(false);

    // Add user message with application details
    const userMessage: Message = {
      id: generateId(),

      text: `I'm applying for ${data.program}:\n\nName: 
      ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nExperience: 
      ${data.experience}\nMotivation: ${data.motivation}`,

      sender: "user",
      timestamp: new Date(),
    };

    // Add confirmation message
    const botMessage: Message = {
      id: generateId(),

      text: `Excellent! Your application for "${data.program}" has been submitted successfully! 
      \n\nWe've received your details and our admissions team will review your application.
      You'll receive an email at ${data.email} within 48 hours with the next steps.
      \n\nThank you for choosing AI Global Networks for your learning journey!`,

      sender: "bot",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setSuggestions(["Other Programs", "Program Details", "Talk to Advisor"]);
  };

  const handleResetChat = () => {
    setMessages([]);
    setSuggestions([]);
    setShowBookingForm(false);
    setShowApplicationForm(false);

    // Re-initialize with welcome message
    try {
      const welcomeResponse = chatbot.getWelcomeMessage();
      const welcomeMessage: Message = {
        id: generateId(),
        text: welcomeResponse.message,
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages([welcomeMessage]);
      setSuggestions(welcomeResponse.suggestions || []);
    } catch (error) {
      const fallbackMessage: Message = {
        id: generateId(),
        text: "Chat reset. How can I help you today?",
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages([fallbackMessage]);
      setSuggestions(["Our Services", "View Programs", "Contact Us"]);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-24 right-6 w-[400px] h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 border border-gray-200"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <ChatbotIcon size={24} className="text-white" animated={true} />
              </div>
              <div>
                <h3 className="font-semibold">AI Assistant</h3>
                <p className="text-xs text-orange-100">Always here to help</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleResetChat}
                className="hover:bg-white/20 p-1.5 rounded-lg transition-colors"
                title="Reset chat"
              >
                <RotateCcw size={18} />
              </button>
              <button
                onClick={onClose}
                className="hover:bg-white/20 p-1.5 rounded-lg transition-colors"
              >
                <Minimize2 size={18} />
              </button>
              <button
                onClick={onClose}
                className="hover:bg-white/20 p-1.5 rounded-lg transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50 scrollbar-thin">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3 mb-4"
              >
                <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                  <ChatbotIcon
                    size={20}
                    className="text-white"
                    animated={true}
                  />
                </div>
                <div className="bg-gray-100 rounded-2xl rounded-tl-none px-4 py-3">
                  <div className="flex gap-1">
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Forms */}
            {showBookingForm && (
              <div className="mb-4">
                <BookingForm
                  onSubmit={handleBookingSubmit}
                  onCancel={() => setShowBookingForm(false)}
                />
              </div>
            )}

            {showApplicationForm && (
              <div className="mb-4">
                <ApplicationForm
                  onSubmit={handleApplicationSubmit}
                  onCancel={() => setShowApplicationForm(false)}
                />
              </div>
            )}

            {/* Suggestions */}
            {suggestions.length > 0 &&
              !isTyping &&
              !showBookingForm &&
              !showApplicationForm && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-wrap gap-2 mb-4"
                >
                  {suggestions.map((suggestion, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="text-xs"
                    >
                      {suggestion}
                    </Button>
                  ))}
                </motion.div>
              )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <ChatInput
            onSendMessage={handleSendMessage}
            disabled={isTyping || showBookingForm || showApplicationForm}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
