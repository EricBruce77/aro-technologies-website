'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaChevronDown } from 'react-icons/fa';
import { capabilities } from '@/data/capabilities';
import AnimatedBackground from './AnimatedBackground';

export default function Capabilities() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleCapability = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="capabilities" className="section-padding text-white relative overflow-hidden scroll-mt-24">
      <AnimatedBackground variant="black" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-primary-400 font-semibold mb-4 text-lg">CAPABILITIES</h2>
          <h3 className="heading-2 mb-6">
            Complete In-House Expertise
          </h3>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From initial concept to final deployment, our comprehensive capabilities
            ensure seamless project execution at every stage.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {capabilities.map((capability, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={capability.slug}
                className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/15 hover:border-primary-400/50 transition-all duration-300"
              >
                {/* Header Button */}
                <button
                  onClick={() => toggleCapability(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleCapability(index);
                    }
                  }}
                  className="w-full p-8 text-left focus:outline-none focus:ring-2 focus:ring-primary-400 rounded-xl"
                  aria-expanded={isOpen}
                  aria-controls={`capability-${index}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      {/* Icon */}
                      <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <capability.icon className="text-white text-2xl" />
                      </div>
                      {/* Title */}
                      <h4 className="text-xl font-bold flex-1">{capability.title}</h4>
                    </div>
                    {/* Chevron */}
                    <FaChevronDown
                      className={`text-primary-400 transition-transform duration-300 flex-shrink-0 mt-1 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Expandable Content */}
                <div
                  id={`capability-${index}`}
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                  role="region"
                  aria-labelledby={`capability-button-${index}`}
                >
                  <div className="px-8 pb-8">
                    {/* Description */}
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {capability.description}
                    </p>

                    {/* Details List */}
                    <ul className="space-y-2">
                      {capability.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start text-gray-200 text-sm">
                          <span className="text-primary-400 mr-2">&bull;</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Link to Detail Page */}
                <div className="px-8 pb-4">
                  <Link
                    href={`/capabilities/${capability.slug}`}
                    className="text-primary-400 hover:text-primary-300 font-semibold text-sm flex items-center gap-2 transition-colors"
                  >
                    Learn More About {capability.title}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-2xl text-gray-200 mb-6">
            Ready to start your automation project?
          </p>
          <Link
            href="#contact"
            className="btn-secondary inline-block text-lg px-12 py-4 shadow-lg hover:shadow-2xl transform hover:-translate-y-1"
          >
            Let's Discuss Your Project
          </Link>
        </div>
      </div>
    </section>
  );
}






