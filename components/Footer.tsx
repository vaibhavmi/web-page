'use client';

import { personalInfo } from '@/data/resume-data';
import { GithubLogo, LinkedinLogo, EnvelopeSimple, Phone } from '@phosphor-icons/react';

export default function Footer() {
  return (
    <footer className="bg-gray-900/50 border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="font-mono text-xl font-bold gradient-text mb-2">
              {'<VM />'}
            </div>
            <p className="text-gray-400 text-sm">
              Built with Next.js, TypeScript & Tailwind CSS
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <a
              href={`https://github.com/${personalInfo.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-cyan-400/10 border border-gray-700 hover:border-cyan-400 flex items-center justify-center text-gray-400 hover:text-cyan-400 transition-all"
              aria-label="GitHub"
            >
              <GithubLogo size={20} weight="fill" />
            </a>
            <a
              href={`https://linkedin.com/in/${personalInfo.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-cyan-400/10 border border-gray-700 hover:border-cyan-400 flex items-center justify-center text-gray-400 hover:text-cyan-400 transition-all"
              aria-label="LinkedIn"
            >
              <LinkedinLogo size={20} weight="fill" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-cyan-400/10 border border-gray-700 hover:border-cyan-400 flex items-center justify-center text-gray-400 hover:text-cyan-400 transition-all"
              aria-label="Email"
            >
              <EnvelopeSimple size={20} weight="fill" />
            </a>
            <a
              href={`tel:${personalInfo.phone}`}
              className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-cyan-400/10 border border-gray-700 hover:border-cyan-400 flex items-center justify-center text-gray-400 hover:text-cyan-400 transition-all"
              aria-label="Phone"
            >
              <Phone size={20} weight="fill" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
