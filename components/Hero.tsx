'use client';

import Link from 'next/link';
import { FaChevronDown, FaCog, FaMicrochip, FaBolt, FaIndustry, FaRobot, FaServer } from 'react-icons/fa';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden scroll-mt-24 text-white"
      style={{
        background: 'linear-gradient(135deg, #001a33 0%, #003d7a 50%, #000000 100%)'
      }}
    >
      {/* Animated Industrial Icons Background */}
      <div className="absolute inset-0 opacity-20">
        {/* Animated Gears */}
        <FaCog className="absolute text-primary-400 animate-spin-slow" style={{ top: '10%', left: '10%', width: '60px', height: '60px', animationDuration: '20s' }} />
        <FaCog className="absolute text-primary-300 animate-spin-slow" style={{ top: '70%', right: '15%', width: '80px', height: '80px', animationDuration: '25s', animationDirection: 'reverse' }} />
        <FaCog className="absolute text-primary-500 animate-spin-slow" style={{ bottom: '15%', left: '20%', width: '50px', height: '50px', animationDuration: '18s' }} />

        {/* Microchips */}
        <FaMicrochip className="absolute text-blue-400 animate-pulse" style={{ top: '25%', right: '20%', width: '45px', height: '45px', animationDuration: '3s' }} />
        <FaMicrochip className="absolute text-blue-300 animate-pulse" style={{ bottom: '30%', left: '15%', width: '40px', height: '40px', animationDuration: '4s' }} />

        {/* Factory/Industry Icons */}
        <FaIndustry className="absolute text-primary-400 animate-float" style={{ top: '50%', left: '5%', width: '70px', height: '70px' }} />
        <FaIndustry className="absolute text-primary-300 animate-float" style={{ top: '15%', right: '8%', width: '55px', height: '55px', animationDelay: '2s' }} />

        {/* Robot Icons */}
        <FaRobot className="absolute text-blue-500 animate-bounce-slow" style={{ bottom: '20%', right: '10%', width: '65px', height: '65px' }} />

        {/* Bolt/Energy Icons */}
        <FaBolt className="absolute text-yellow-400 animate-pulse" style={{ top: '40%', right: '25%', width: '35px', height: '35px', animationDuration: '2s' }} />
        <FaBolt className="absolute text-yellow-300 animate-pulse" style={{ bottom: '40%', left: '30%', width: '30px', height: '30px', animationDuration: '2.5s' }} />

        {/* Server Icons */}
        <FaServer className="absolute text-primary-400 animate-float" style={{ top: '60%', right: '30%', width: '50px', height: '50px', animationDelay: '1s' }} />
        <FaServer className="absolute text-primary-500 animate-float" style={{ bottom: '50%', left: '25%', width: '45px', height: '45px', animationDelay: '3s' }} />
      </div>

      {/* Content */}
      <div className="container-custom section-padding text-center relative z-10 pt-24 sm:pt-0">
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full text-white mb-8 border border-white/30">
            <span className="text-sm font-semibold tracking-wide">
              Trusted Since 1990 &bull; 30+ Years of Excellence
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="heading-1 text-white mb-6 drop-shadow-lg">
            Industrial Automation
            <br />
            <span className="text-primary-100">Engineered to Perfection</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-white/85 mb-12 max-w-3xl mx-auto">
            Delivering high-quality automation, controls, electrical, and mechanical solutions
            with a team of expert technicians, technologists, and skilled trades people.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="#contact" className="btn-primary text-lg px-10 py-4 shadow-2xl shadow-black/20">
              Request a Quote
            </Link>
            <Link href="#about" className="btn-primary text-lg px-10 py-4 shadow-2xl shadow-black/20">
              Learn More
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-white/30">
            {[
              { label: 'Years Experience', value: '30+' },
              { label: 'Projects Completed', value: '500+' },
              { label: 'Client Satisfaction', value: '100%' },
              { label: 'Support Available', value: '24/7' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold text-primary-50 mb-2">{stat.value}</div>
                <div className="text-white/75">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Link href="#about" className="text-white opacity-70 hover:opacity-100 transition-opacity">
          <FaChevronDown size={32} />
        </Link>
      </div>
    </section>
  );
}
