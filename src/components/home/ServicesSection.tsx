"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Brain,
  GraduationCap,
  Lightbulb,
  LineChart,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { companyData } from "@/data/companyInfo";

export const ServicesSection: React.FC = () => {
  const icons = [Brain, GraduationCap, Lightbulb, LineChart];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      id="solutions"
      className="relative py-32 bg-gradient-to-b from-black via-gray-900/50 to-black overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(249,115,22,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.05),transparent_50%)]" />

        {/* Floating geometric shapes */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-32 h-32 border border-orange-500/10 rounded-lg"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 left-20 w-40 h-40 border border-purple-500/10 rounded-full"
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
            <Sparkles size={16} />
            <span className="text-sm font-medium">Our Expertise</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Comprehensive{" "}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                AI Solutions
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
            Specialized departments working in harmony to deliver cutting-edge
            AI solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Departments Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {companyData.departments.map((dept, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={dept.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                {/* Card Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

                {/* Card Content */}
                <div className="relative bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 group-hover:border-orange-500/50 transition-all duration-500 h-full">
                  {/* Corner Accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Icon Container */}
                  <div className="relative mb-6">
                    <motion.div
                      className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-orange-500/20"
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon size={30} className="text-white" />
                    </motion.div>
                    {/* Icon Glow */}
                    <div className="absolute inset-0 bg-orange-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Text Content */}
                  <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-orange-400 transition-colors duration-300">
                    {dept.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-5 leading-relaxed">
                    {dept.description}
                  </p>

                  {/* Services List */}
                  <ul className="space-y-2.5 mb-6">
                    {dept.services.slice(0, 3).map((service, idx) => (
                      <motion.li
                        key={idx}
                        className="text-sm text-gray-500 flex items-start gap-2 group-hover:text-gray-400 transition-colors"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <span className="text-orange-500 mt-1 flex-shrink-0">
                          ●
                        </span>
                        <span className="flex-1">{service}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Learn More Link */}
                  <div className="flex items-center gap-2 text-sm text-orange-500 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <span className="font-medium">Learn More</span>
                    <ArrowUpRight
                      size={16}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-4">
            Ready to transform your business with AI?
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300 group">
            Explore All Solutions
            <ArrowUpRight
              size={18}
              className="inline-block ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
