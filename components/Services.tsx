import Link from 'next/link';
import { services } from '@/data/services';
import AnimatedBackground from './AnimatedBackground';

export default function Services() {
  const gradients = [
    'from-primary-400 to-primary-600',
    'from-primary-100 to-primary-300',
    'from-industrial-dark to-industrial-steel',
    'from-accent-gold to-[#bca45a]'
  ];

  return (
    <section id="services" className="section-padding relative scroll-mt-24 overflow-hidden">
      <AnimatedBackground variant="blue" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-primary-300 font-semibold mb-4 text-lg">OUR SERVICES</h2>
          <h3 className="heading-2 text-white mb-6">
            Comprehensive Automation Solutions
          </h3>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From design to deployment, we provide end-to-end automation services
            tailored to your industrial needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl hover:bg-white/15 group hover:scale-[1.02] transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <div className={`h-2 bg-gradient-to-r ${gradients[index % gradients.length]}`}></div>
              <div className="p-8">
                <div className={`w-16 h-16 bg-gradient-to-br ${gradients[index % gradients.length]} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="text-white text-3xl" />
                </div>
                <h4 className="heading-3 text-2xl mb-4 text-white group-hover:text-primary-300 transition-colors">
                  {service.title}
                </h4>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {service.summary}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-300">
                      <svg className="w-5 h-5 text-primary-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 text-primary-300 font-semibold group-hover:gap-3 flex items-center gap-2 transition-all">
                  Learn More
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-industrial-steel to-industrial-dark rounded-2xl p-12 text-white">
            <h3 className="heading-3 mb-4">Need a Custom Solution?</h3>
            <p className="text-xl mb-8 opacity-90">
              Our team of specialists can design and implement tailored automation solutions for your unique requirements.
            </p>
            <Link href="#contact" className="btn-secondary inline-block text-lg px-10 py-4">
              Request a Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

