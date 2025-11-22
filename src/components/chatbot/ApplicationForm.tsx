import React, { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Mail, User, Phone, Send, FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { companyData } from "@/data/companyInfo";

interface ApplicationFormProps {
  onSubmit: (data: ApplicationFormData) => void;
  onCancel: () => void;
  suggestedProgram?: string;
}

export interface ApplicationFormData {
  name: string;
  email: string;
  phone: string;
  program: string;
  experience: string;
  motivation: string;
}

export const ApplicationForm: React.FC<ApplicationFormProps> = ({
  onSubmit,
  onCancel,
  suggestedProgram,
}) => {
  const [formData, setFormData] = useState<ApplicationFormData>({
    name: "",
    email: "",
    phone: "",
    program: suggestedProgram || "",
    experience: "",
    motivation: "",
  });

  const [errors, setErrors] = useState<Partial<ApplicationFormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<ApplicationFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    if (!formData.program) {
      newErrors.program = "Please select a program";
    }

    if (!formData.experience.trim()) {
      newErrors.experience = "Please describe your experience";
    }

    if (!formData.motivation.trim()) {
      newErrors.motivation = "Please tell us why you want to join";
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

  const handleChange = (field: keyof ApplicationFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 shadow-xl max-h-[500px] overflow-y-auto scrollbar-thin"
    >
      <div className="flex items-center gap-2 mb-4">
        <GraduationCap className="text-orange-500" size={24} />
        <h3 className="text-lg font-semibold text-white">
          Program Application
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Field */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <User size={16} className="inline mr-1" />
            Full Name *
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
            Email Address *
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

        {/* Phone Field */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <Phone size={16} className="inline mr-1" />
            Phone Number *
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+1 (555) 123-4567"
            className={`w-full bg-gray-900/50 border ${
              errors.phone ? "border-red-500" : "border-gray-700"
            } rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors text-sm`}
          />
          {errors.phone && (
            <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
          )}
        </div>

        {/* Program Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <GraduationCap size={16} className="inline mr-1" />
            Select Program *
          </label>
          <select
            value={formData.program}
            onChange={(e) => handleChange("program", e.target.value)}
            className={`w-full bg-gray-900/50 border ${
              errors.program ? "border-red-500" : "border-gray-700"
            } rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500 transition-colors text-sm`}
          >
            <option value="">Choose a program...</option>
            {companyData.programs.map((program) => (
              <option key={program.id} value={program.name}>
                {program.name} ({program.level})
              </option>
            ))}
          </select>
          {errors.program && (
            <p className="text-red-400 text-xs mt-1">{errors.program}</p>
          )}
        </div>

        {/* Experience Field */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <FileText size={16} className="inline mr-1" />
            Relevant Experience *
          </label>
          <textarea
            value={formData.experience}
            onChange={(e) => handleChange("experience", e.target.value)}
            placeholder="Briefly describe your background and experience..."
            rows={2}
            className={`w-full bg-gray-900/50 border ${
              errors.experience ? "border-red-500" : "border-gray-700"
            } rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors text-sm resize-none`}
          />
          {errors.experience && (
            <p className="text-red-400 text-xs mt-1">{errors.experience}</p>
          )}
        </div>

        {/* Motivation Field */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <FileText size={16} className="inline mr-1" />
            Why do you want to join? *
          </label>
          <textarea
            value={formData.motivation}
            onChange={(e) => handleChange("motivation", e.target.value)}
            placeholder="Tell us what motivates you to join this program..."
            rows={2}
            className={`w-full bg-gray-900/50 border ${
              errors.motivation ? "border-red-500" : "border-gray-700"
            } rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors text-sm resize-none`}
          />
          {errors.motivation && (
            <p className="text-red-400 text-xs mt-1">{errors.motivation}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <Button type="submit" variant="primary" className="flex-1 group">
            <Send
              size={16}
              className="mr-2 group-hover:translate-x-0.5 transition-transform"
            />
            Submit Application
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
        We'll review your application and get back to you within 48 hours
      </p>
    </motion.div>
  );
};
