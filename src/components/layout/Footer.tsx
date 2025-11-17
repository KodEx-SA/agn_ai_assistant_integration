"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Github,
  Linkedin,
  Twitter,
  Instagram,
} from "lucide-react";
import { companyData } from "@/data/companyInfo";

export const Footer: React.FC = () => {
  const socialLinks = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ];

  return (
    <footer className="relative bg-black border-t border-gray-800/50 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.05),transparent_50%)]" />
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute inset-0 bg-[linear-gradient(rgba(249,115,22,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.02)_1px,transparent_1px)] bg-[size:100px_100px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-12">
            {/* Company Info - Spans more columns */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 text-white mb-6"
              >
                <div className="relative group">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-orange-500/20">
                    <Cpu size={28} />
                  </div>
                  <div className="absolute inset-0 bg-orange-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className="text-2xl font-bold">AI Global Networks</span>
              </motion.div>

              <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
                {companyData.description}
              </p>

              {/* Contact Info */}
              <div className="space-y-4">
                {[
                  {
                    icon: Mail,
                    text: companyData.contact.email,
                    href: `mailto:${companyData.contact.email}`,
                  },
                  {
                    icon: Phone,
                    text: companyData.contact.phone,
                    href: `tel:${companyData.contact.phone}`,
                  },
                  {
                    icon: MapPin,
                    text: companyData.contact.address,
                    href: "#",
                  },
                ].map((contact, index) => (
                  <motion.a
                    key={index}
                    href={contact.href}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 text-sm text-gray-400 hover:text-orange-500 transition-colors group"
                  >
                    <contact.icon
                      size={18}
                      className="mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform"
                    />
                    <span>{contact.text}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-white font-semibold mb-6 text-lg">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {[
                  { name: "Solutions", href: "#solutions" },
                  { name: "Programs", href: "#programs" },
                  { name: "About Us", href: "#about" },
                  { name: "Blog", href: "#blog" },
                  { name: "Careers", href: "#careers" },
                  { name: "Contact", href: "#contact" },
                ].map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-orange-500 transition-colors text-sm flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-4 h-px bg-orange-500 transition-all duration-300" />
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-2">
              <h3 className="text-white font-semibold mb-6 text-lg">
                Services
              </h3>
              <ul className="space-y-3">
                {companyData.services.slice(0, 6).map((service, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <a
                      href="#"
                      className="text-gray-400 hover:text-orange-500 transition-colors text-sm flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-4 h-px bg-orange-500 transition-all duration-300" />
                      {service}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="lg:col-span-3">
              <h3 className="text-white font-semibold mb-6 text-lg">
                Stay Updated
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                Subscribe to our newsletter for the latest AI insights and
                updates.
              </p>

              <div className="relative mb-6">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-orange-500 to-orange-600 text-white p-2 rounded-lg hover:shadow-lg hover:shadow-orange-500/30 transition-all group">
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </button>
              </div>

              {/* Social Links */}
              <div>
                <p className="text-gray-400 text-sm mb-4">Follow us</p>
                <div className="flex gap-3">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ y: -3 }}
                      className="relative group"
                      aria-label={social.label}
                    >
                      <div className="w-10 h-10 bg-gray-900 border border-gray-700 rounded-lg flex items-center justify-center text-gray-400 group-hover:text-orange-500 group-hover:border-orange-500 transition-all">
                        <social.icon size={18} />
                      </div>
                      <div className="absolute inset-0 bg-orange-500/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gray-800/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm text-gray-500"
            >
              © {new Date().getFullYear()} AI Global Networks. All rights
              reserved.
            </motion.p>

            <div className="flex flex-wrap gap-6 text-sm">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                (item, index) => (
                  <motion.a
                    key={item}
                    href="#"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-gray-500 hover:text-orange-500 transition-colors"
                  >
                    {item}
                  </motion.a>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Glow Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
    </footer>
  );
};
