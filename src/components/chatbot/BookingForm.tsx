import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Mail, User, MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface BookingFormProps {
  onSubmit: (data: BookingFormData) => void;
  onCancel: () => void;
}

export interface BookingFormData {
  name: string;
  email: string;
  date: string;
  time: string;
  topic: string;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  onSubmit,
  onCancel,
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: "",
    email: "",
    date: "",
    time: "",
    topic: "",
  });

  const [errors, setErrors] = useState<Partial<BookingFormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<BookingFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    if (!formData.time) {
      newErrors.time = "Time is required";
    }

    if (!formData.topic.trim()) {
      newErrors.topic = "Topic is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (field: keyof BookingFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 shadow-xl"
    >
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="text-orange-500" size={24} />
        <h3 className="text-lg font-semibold text-white">
          Schedule CEO Consultation
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Field */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <User size={16} className="inline mr-1" />
            Full Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="John Doe"
            className={`w-full bg-gray-900/50 border ${
              errors.name ? "border-red-500" : "border-gray-700"
            } rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors text-sm`}
          />
          {errors.name && (
            <p className="text-red-400 text-xs mt-1">{errors.name}</p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <Mail size={16} className="inline mr-1" />
            Email Address
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="john@example.com"
            className={`w-full bg-gray-900/50 border ${
              errors.email ? "border-red-500" : "border-gray-700"
            } rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors text-sm`}
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        {/* Date and Time Row */}
        <div className="grid grid-cols-2 gap-4">
          {/* Date Field */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              <Calendar size={16} className="inline mr-1" />
              Date
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => handleChange("date", e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              className={`w-full bg-gray-900/50 border ${
                errors.date ? "border-red-500" : "border-gray-700"
              } rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500 transition-colors text-sm`}
            />
            {errors.date && (
              <p className="text-red-400 text-xs mt-1">{errors.date}</p>
            )}
          </div>

          {/* Time Field */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              <Clock size={16} className="inline mr-1" />
              Time
            </label>
            <input
              type="time"
              value={formData.time}
              onChange={(e) => handleChange("time", e.target.value)}
              className={`w-full bg-gray-900/50 border ${
                errors.time ? "border-red-500" : "border-gray-700"
              } rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500 transition-colors text-sm`}
            />
            {errors.time && (
              <p className="text-red-400 text-xs mt-1">{errors.time}</p>
            )}
          </div>
        </div>

        {/* Topic Field */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <MessageSquare size={16} className="inline mr-1" />
            Discussion Topic
          </label>
          <textarea
            value={formData.topic}
            onChange={(e) => handleChange("topic", e.target.value)}
            placeholder="Brief description of what you'd like to discuss..."
            rows={3}
            className={`w-full bg-gray-900/50 border ${
              errors.topic ? "border-red-500" : "border-gray-700"
            } rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors text-sm resize-none`}
          />
          {errors.topic && (
            <p className="text-red-400 text-xs mt-1">{errors.topic}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <Button type="submit" variant="primary" className="flex-1 group">
            <Send
              size={16}
              className="mr-2 group-hover:translate-x-0.5 transition-transform"
            />
            Submit Request
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="border-gray-700 text-gray-300 hover:bg-gray-800"
          >
            Cancel
          </Button>
        </div>
      </form>

      <p className="text-xs text-gray-500 mt-4 text-center">
        We'll confirm your consultation within 24 hours
      </p>
    </motion.div>
  );
};
