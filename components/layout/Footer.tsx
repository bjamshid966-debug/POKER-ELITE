'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Heart,
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Shield,
  HelpCircle,
  DollarSign,
  Spade,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Games',
      links: [
        { label: 'Texas Hold\'em', href: '/poker/holdem' },
        { label: 'Omaha', href: '/poker/omaha' },
        { label: 'Slots', href: '/casino/slots' },
        { label: 'Roulette', href: '/casino/roulette' },
        { label: 'Blackjack', href: '/casino/blackjack' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Press', href: '/press' },
        { label: 'Blog', href: '/blog' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', href: '/help' },
        { label: 'FAQ', href: '/faq' },
        { label: 'Contact Support', href: '/support' },
        { label: 'Bug Reports', href: '/bugs' },
        { label: 'Feedback', href: '/feedback' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Responsible Gaming', href: '/responsible-gaming' },
        { label: 'Compliance', href: '/compliance' },
        { label: 'Cookie Policy', href: '/cookies' },
      ],
    },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Mail, href: '#', label: 'Email' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <footer className="bg-gradient-to-b from-slate-900 via-slate-950 to-black border-t border-slate-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Section: About & Social */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12"
        >
          {/* Company Info */}
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-amber-600 to-red-600 rounded-lg">
                <Spade className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">PokerVault</h2>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your premier destination for premium poker and casino gaming. Experience world-class entertainment with fair play guaranteed and responsible gaming supported.
            </p>

            {/* Contact Info */}
            <div className="space-y-2 pt-4">
              <div className="flex items-center gap-3 text-sm text-slate-400 hover:text-slate-200 transition-colors">
                <Phone className="w-4 h-4 text-blue-400" />
                <span>+1 (800) POKER-11</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400 hover:text-slate-200 transition-colors">
                <Mail className="w-4 h-4 text-blue-400" />
                <span>support@pokervault.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400 hover:text-slate-200 transition-colors">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>Las Vegas, Nevada</span>
              </div>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-base font-semibold text-white">Follow Us</h3>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 bg-slate-800 hover:bg-blue-600 rounded-lg transition-all duration-200 text-slate-400 hover:text-white"
                    title={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>

            {/* Certifications */}
            <div className="pt-4 space-y-3">
              <p className="text-xs font-semibold text-slate-400 uppercase">Certifications</p>
              <div className="flex gap-3 flex-wrap">
                <div className="px-3 py-1.5 bg-slate-800 rounded-lg flex items-center gap-2 text-xs text-slate-300">
                  <Shield className="w-3 h-3 text-green-400" />
                  <span>SSL Secured</span>
                </div>
                <div className="px-3 py-1.5 bg-slate-800 rounded-lg flex items-center gap-2 text-xs text-slate-300">
                  <DollarSign className="w-3 h-3 text-green-400" />
                  <span>Licensed</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Links Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 py-8 border-y border-slate-800"
        >
          {footerSections.map((section) => (
            <motion.div key={section.title} variants={itemVariants}>
              <h3 className="text-sm font-semibold text-white mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-1"
                    >
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Responsible Gaming Banner */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-gradient-to-r from-amber-900 to-orange-900 rounded-lg p-6 border border-amber-700 border-opacity-50 mb-8"
        >
          <div className="flex items-start gap-4">
            <Heart className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-base font-semibold text-amber-100 mb-2">Responsible Gaming</h3>
              <p className="text-sm text-amber-100 opacity-90 leading-relaxed mb-3">
                We're committed to promoting responsible gambling. If you or someone you know is struggling with gambling addiction, please reach out to the National Council on Problem Gambling (NCPG) at 1-800-GAMBLER.
              </p>
              <a
                href="/responsible-gaming"
                className="inline-flex items-center gap-2 text-sm font-medium text-amber-300 hover:text-amber-200 transition-colors"
              >
                <HelpCircle className="w-4 h-4" />
                Learn More
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="border-t border-slate-800 bg-slate-950 bg-opacity-50 py-6"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © {currentYear} PokerVault. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="/privacy"
                className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="/contact"
                className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};
