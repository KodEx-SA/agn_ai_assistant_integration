import React from "react";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import { Message } from "@/types";
import { formatTime } from "@/lib/utils";
import { ChatbotIcon } from "./ChatbotIcon";

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.sender === "bot";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isBot ? "justify-start" : "justify-end"} mb-4`}
    >
      {isBot && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
          <ChatbotIcon size={18} className="text-white" animated={false} />
        </div>
      )}

      <div
        className={`flex flex-col ${
          isBot ? "items-start" : "items-end"
        } max-w-[75%]`}
      >
        <div
          className={`rounded-2xl px-4 py-2.5 ${
            isBot
              ? "bg-gray-100 text-gray-800 rounded-tl-none"
              : "bg-orange-500 text-white rounded-tr-none"
          }`}
        >
          <p className="text-sm whitespace-pre-wrap break-words leading-relaxed">
            {message.text}
          </p>
        </div>
        <span className="text-xs text-gray-400 mt-1 px-1">
          {formatTime(message.timestamp)}
        </span>
      </div>

      {!isBot && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
          <User size={18} className="text-white" />
        </div>
      )}
    </motion.div>
  );
};
