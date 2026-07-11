'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import {
  personalInfo,
  about,
  workExperience,
  internships,
  projects,
  skills,
  education,
  achievements,
  hobbies,
} from '@/data/resume-data';
import {
  GithubLogo,
  LinkedinLogo,
  EnvelopeSimple,
  DownloadSimple,
  MapPin,
  Calendar,
  Trophy,
  Code,
  Briefcase,
  GraduationCap,
  Image as ImageIcon,
} from '@phosphor-icons/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animations
      gsap.from('.hero-name', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
      });

      gsap.from('.hero-title', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.5,
      });

      gsap.from('.hero-cta', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        delay: 0.8,
      });

      // Section animations
      gsap.utils.toArray('.section-animate').forEach((section: any) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          },
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        });
      });

      // Card animations
      gsap.utils.toArray('.card-animate').forEach((card: any) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          y: 40,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      >
        {/* Background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)]" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="hero-name mb-4">
            <p className="text-cyan-400 font-mono text-sm md:text-base mb-2">
              {'> console.log("Hello World")'}
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 glitch-hover">
              <span className="gradient-text">{personalInfo.name}</span>
            </h1>
          </div>

          <div className="hero-title mb-12">
            <p className="text-2xl md:text-4xl text-gray-300 font-mono mb-6">
              {personalInfo.title}
            </p>
            <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto">
              {about.bio.split('.')[0]}.
            </p>
          </div>

          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="#contact" className="btn-primary">
              Get In Touch
            </a>
            <a
              href={personalInfo.resumeFile}
              download
              className="btn-secondary inline-flex items-center gap-2"
            >
              <DownloadSimple size={20} weight="bold" />
              Download Resume
            </a>
          </div>

          <div className="hero-cta flex gap-4 justify-center">
            <a
              href={`https://github.com/${personalInfo.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <GithubLogo size={28} weight="fill" />
            </a>
            <a
              href={`https://linkedin.com/in/${personalInfo.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <LinkedinLogo size={28} weight="fill" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <EnvelopeSimple size={28} weight="fill" />
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-cyan-400/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-2 bg-cyan-400 rounded-full" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-animate section-bg-slate py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-heading text-cyan-400">About Me</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <p className="text-gray-300 text-lg leading-relaxed mb-6">{about.bio}</p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                {about.highlights.map((highlight, index) => (
                  <div key={index} className="card-animate card">
                    <div className="flex items-center gap-2 text-cyan-400 font-mono text-sm">
                      <span className="text-green-400">✓</span>
                      {highlight}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-animate flex items-center justify-center">
              <div className="w-64 h-64 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 flex items-center justify-center">
                <p className="text-gray-500 font-mono text-sm">Profile Photo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section-animate section-bg-cyan-tint py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-heading text-cyan-400">Work Experience</h2>

          <div className="space-y-8">
            {workExperience.map((job, index) => (
              <div key={index} className="card-animate card">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{job.position}</h3>
                    <p className="text-cyan-400 font-mono">{job.company}</p>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 mt-2 md:mt-0">
                    <Calendar size={18} />
                    <span className="font-mono text-sm">{job.duration}</span>
                    {job.current && (
                      <span className="px-2 py-1 bg-green-400/10 text-green-400 text-xs rounded-full border border-green-400/30">
                        Current
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-3">
                  {job.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300">
                      <span className="text-cyan-400 flex-shrink-0 leading-relaxed">▹</span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <h3 className="text-2xl font-bold text-white mt-12 mb-6 font-mono">
              <Briefcase size={24} className="inline mr-2" />
              Internships
            </h3>

            {internships.map((internship, index) => (
              <div key={index} className="card-animate card">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{internship.company}</h3>
                  <span className="text-gray-400 font-mono text-sm">{internship.duration}</span>
                </div>

                <ul className="space-y-2">
                  {internship.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                      <span className="text-cyan-400 flex-shrink-0 leading-relaxed">▹</span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-animate section-bg-zinc py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-heading text-cyan-400">Projects</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="card-animate card group">
                <div className="flex items-start justify-between mb-4">
                  <Code size={32} className="text-cyan-400" />
                  <span className="text-gray-400 font-mono text-xs">{project.duration}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 font-mono">{project.description}</p>

                <ul className="space-y-2 mb-4">
                  {project.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                      <span className="text-cyan-400 flex-shrink-0 leading-relaxed">▹</span>
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-cyan-400/10 text-cyan-400 text-xs rounded-full border border-cyan-400/30 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-animate section-bg-purple-tint py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-heading text-cyan-400">Technical Skills</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, items], index) => (
              <div key={index} className="card-animate card">
                <h3 className="text-lg font-bold text-white mb-4 font-mono flex items-center gap-2">
                  <span className="text-cyan-400">&gt;</span>
                  {category}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {items.map((skill, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 text-gray-300 rounded-lg border border-gray-700 hover:border-cyan-400/50 transition-all text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section-animate section-bg-neutral py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-heading text-cyan-400">
            <GraduationCap size={32} className="text-cyan-400" />
            Education
          </h2>

          <div className="space-y-6">
            {education.map((edu, index) => (
              <div key={index} className="card-animate card">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                    <p className="text-cyan-400 font-mono text-sm">{edu.institute}</p>
                  </div>
                  <div className="mt-2 md:mt-0 text-right">
                    <p className="text-gray-400 font-mono text-sm">{edu.year}</p>
                    <p className="text-green-400 font-mono font-bold">{edu.score}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="section-animate section-bg-emerald-tint py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-heading text-cyan-400">
            <Trophy size={32} className="text-cyan-400" />
            Achievements
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="card-animate card group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Trophy size={24} className="text-yellow-500" weight="fill" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-bold text-white">{achievement.title}</h3>
                      <span className="text-gray-400 font-mono text-xs">{achievement.year}</span>
                    </div>
                    <p className="text-gray-300 text-sm">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section id="hobbies" className="section-animate section-bg-slate py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-heading text-cyan-400">
            <ImageIcon size={32} className="text-cyan-400" />
            Hobbies & Interests
          </h2>

          {hobbies.map((hobby, index) => (
            <div key={index} className="card-animate card">
              <h3 className="text-2xl font-bold text-white mb-4">{hobby.title}</h3>
              <p className="text-gray-300 mb-6">{hobby.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {hobby.images.map((image, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-lg border border-gray-700 hover:border-cyan-400/50 transition-all overflow-hidden group relative"
                  >
                    <img
                      src={image}
                      alt={`${hobby.title} ${i + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-animate section-bg-cyan-tint py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-heading justify-center text-cyan-400 mb-8">Get In Touch</h2>

          <p className="text-gray-300 text-lg mb-12 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, interesting projects, or potential
            collaborations. Feel free to reach out!
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <a
              href={`mailto:${personalInfo.email}`}
              className="card group hover:scale-105 transition-transform"
            >
              <EnvelopeSimple size={32} className="text-cyan-400 mx-auto mb-3" weight="fill" />
              <p className="text-gray-400 text-sm mb-1">Email</p>
              <p className="text-white font-mono">{personalInfo.email}</p>
            </a>

            <a
              href={`tel:${personalInfo.phone}`}
              className="card group hover:scale-105 transition-transform"
            >
              <div className="text-cyan-400 mx-auto mb-3 text-3xl">📱</div>
              <p className="text-gray-400 text-sm mb-1">Phone</p>
              <p className="text-white font-mono">{personalInfo.phone}</p>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://linkedin.com/in/${personalInfo.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              <LinkedinLogo size={20} weight="fill" />
              Connect on LinkedIn
            </a>
            <a
              href={personalInfo.resumeFile}
              download
              className="btn-secondary inline-flex items-center gap-2"
            >
              <DownloadSimple size={20} weight="bold" />
              Download Resume
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
