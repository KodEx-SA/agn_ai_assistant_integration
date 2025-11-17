"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Clock,
  Award,
  ArrowRight,
  Star,
  Users,
  CheckCircle,
  Sparkles,
} from "lucide-react";
import { companyData } from "@/data/companyInfo";
import { Button } from "@/components/ui/Button";

export const ProgramsSection: React.FC = () => {
  const levelColors = {
    Beginner: "from-green-500 to-emerald-600",
    Intermediate: "from-blue-500 to-cyan-600",
    Advanced: "from-purple-500 to-pink-600",
    Executive: "from-orange-500 to-red-600",
  };

  return (
    <section id="programs" className="relative py-32 bg-black overflow-hidden">
      {/* Advanced Background */}
      <div className="absolute inset-0">
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(168,85,247,0.08),transparent_50%)]" />

        {/* Animated Grid */}
        <motion.div
          className="absolute inset-0 bg-[linear-gradient(rgba(249,115,22,0.02)_2px,transparent_2px),linear-gradient(90deg,rgba(249,115,22,0.02)_2px,transparent_2px)] bg-[size:100px_100px]"
          animate={{
            backgroundPosition: ["0px 0px", "100px 100px"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Floating Elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-40 right-20 w-64 h-64 bg-gradient-to-br from-orange-500/10 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-40 left-20 w-80 h-80 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 mb-6 backdrop-blur-sm"
          >
            <Award size={16} />
            <span className="text-sm font-medium">Learn & Grow</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Elite Training{" "}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                Programs
              </span>
              <motion.div
                className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-transparent rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Master AI and machine learning with our industry-leading
            certification programs
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {companyData.programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="relative group"
            >
              {/* Card Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 via-purple-500/10 to-orange-500/20 rounded-3xl opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-500" />

              {/* Card */}
              <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl p-8 border border-gray-700/50 group-hover:border-orange-500/50 transition-all duration-500 overflow-hidden h-full">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.3),transparent_70%)]" />
                </div>

                {/* Corner Decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-transparent rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Header */}
                <div className="relative flex items-start justify-between mb-6">
                  <div
                    className={`px-4 py-1.5 bg-gradient-to-r ${
                      levelColors[program.level as keyof typeof levelColors]
                    } rounded-full`}
                  >
                    <span className="text-white text-xs font-semibold">
                      {program.level}
                    </span>
                  </div>
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Award size={28} className="text-orange-500" />
                  </motion.div>
                </div>

                {/* Title */}
                <h3 className="relative text-2xl md:text-3xl font-bold mb-4 text-white group-hover:text-orange-400 transition-colors duration-300">
                  {program.name}
                </h3>

                {/* Description */}
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {program.description}
                </p>

                {/* Stats */}
                <div className="flex flex-wrap items-center gap-6 mb-8 pb-6 border-b border-gray-700/50">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock size={18} className="text-orange-500" />
                    <span className="text-gray-300 font-medium">
                      {program.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users size={18} className="text-orange-500" />
                    <span className="text-gray-300 font-medium">
                      Live Sessions
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Star size={18} className="text-orange-500" />
                    <span className="text-gray-300 font-medium">
                      Certificate
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {[
                    "Hands-on projects",
                    "Expert mentorship",
                    "Industry certification",
                  ].map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-3 text-sm text-gray-400"
                    >
                      <CheckCircle
                        size={18}
                        className="text-green-500 flex-shrink-0"
                      />
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-orange-600 group-hover:text-white group-hover:border-transparent transition-all duration-300 relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    Apply Now
                    <ArrowRight
                      size={18}
                      className="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </span>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Feature Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="relative bg-gradient-to-r from-orange-500/10 via-purple-500/10 to-orange-500/10 rounded-3xl p-8 md:p-12 border border-orange-500/20 backdrop-blur-sm overflow-hidden"
        >
          {/* Background Effects */}
          <div className="absolute inset-0">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-r from-orange-500/5 to-transparent rounded-full"
            />
          </div>

          <div className="relative z-10 text-center">
            <Sparkles className="text-orange-500 mx-auto mb-4" size={32} />
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
              Not sure which program is right for you?
            </h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              Schedule a free consultation with our education advisors to find
              the perfect learning path
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300 group">
              Talk to an Advisor
              <ArrowRight
                size={18}
                className="inline-block ml-2 group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
