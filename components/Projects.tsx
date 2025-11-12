'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaChevronDown } from 'react-icons/fa';
import { projects } from '@/data/projects';
import AnimatedBackground from './AnimatedBackground';

export default function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleProject = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="projects" className="section-padding relative scroll-mt-24 overflow-hidden">
      <AnimatedBackground variant="blue" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-primary-300 font-semibold mb-4 text-lg">OUR PROJECTS</h2>
          <h3 className="heading-2 text-white mb-6">
            Proven Excellence Across Industries
          </h3>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We've delivered automation solutions to a wide array of industries,
            consistently exceeding expectations with innovative and reliable systems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={project.slug}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl overflow-hidden hover:bg-white/15 transition-all duration-300"
              >
                {/* Project Image */}
                <Link href={`/projects/${project.slug}`} className="block">
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-industrial-dark to-industrial-steel group">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-industrial-dark/80 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 z-10">
                      <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center">
                        <project.icon className="text-white text-2xl" />
                      </div>
                    </div>
                  </div>
                </Link>

                {/* Project Header */}
                <button
                  onClick={() => toggleProject(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleProject(index);
                    }
                  }}
                  className="w-full p-6 text-left focus:outline-none focus:ring-2 focus:ring-primary-600"
                  aria-expanded={isOpen}
                  aria-controls={`project-${index}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="text-primary-300 text-sm font-semibold mb-2">
                        {project.category}
                      </div>
                      <h4 className="text-xl font-bold text-white mb-3">
                        {project.title}
                      </h4>
                      <p className="text-gray-300 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    <FaChevronDown
                      className={`text-primary-300 transition-transform duration-300 flex-shrink-0 mt-1 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Expandable Details */}
                <div
                  id={`project-${index}`}
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                  role="region"
                  aria-labelledby={`project-button-${index}`}
                >
                  <div className="px-6 pb-6 border-t border-white/20 pt-4">
                    {/* Technologies */}
                    <div className="mb-4">
                      <h5 className="text-sm font-semibold text-white mb-2">Technologies Used</h5>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-primary-500/20 text-primary-300 rounded-full text-xs font-medium border border-primary-400/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="mb-4">
                      <h5 className="text-sm font-semibold text-white mb-1">Project Timeline</h5>
                      <p className="text-gray-300 text-sm">{project.timeline}</p>
                    </div>

                    {/* Highlights */}
                    <div>
                      <h5 className="text-sm font-semibold text-white mb-2">Key Achievements</h5>
                      <ul className="space-y-1">
                        {project.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start text-gray-300 text-sm">
                            <span className="text-primary-400 mr-2">✓</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA */}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="mt-4 inline-flex items-center gap-2 text-primary-300 hover:text-primary-200 font-semibold text-sm transition-colors"
                    >
                      View Full Project Details
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Industries We Serve */}
        <div className="mt-20 text-center">
          <h4 className="heading-3 mb-8 text-white">Industries We Serve</h4>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Automotive',
              'Food & Beverage',
              'Pharmaceutical',
              'Packaging',
              'Manufacturing',
              'Logistics',
              'Chemical Processing',
              'Material Handling',
              'Assembly',
              'Quality Control',
            ].map((industry, idx) => (
              <span
                key={idx}
                className="px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white font-medium hover:bg-white/20 transition-all duration-300 cursor-default"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
