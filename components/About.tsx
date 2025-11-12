import { FaAward, FaUsers, FaLightbulb, FaCertificate } from 'react-icons/fa';
import AnimatedBackground from './AnimatedBackground';

export default function About() {
  return (
    <section id="about" className="section-padding relative scroll-mt-24 overflow-hidden">
      <AnimatedBackground variant="black" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div>
            <h2 className="text-primary-400 font-semibold mb-4 text-lg">ABOUT US</h2>
            <h3 className="heading-2 text-white mb-6">
              Three Decades of Industrial Excellence
            </h3>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                <strong className="text-white">ARO Technologies Inc.</strong> was established in 1990 as a privately held
                enterprise by <strong className="text-white">Stephen Agar</strong>, <strong className="text-white">Richard Redpath</strong>, and <strong className="text-white">Bill Owens</strong>
                {' '}to deliver automation services and technological innovation to industries across Ontario.
              </p>
              <p>
                With over 30 years of proven expertise, we specialize in providing comprehensive
                industrial automation solutions that combine cutting-edge technology with
                reliable, high-quality workmanship.
              </p>
              <p>
                Our team of in-house specialists includes experienced technicians, technologists,
                and skilled trades people dedicated to delivering complete machinery development
                solutions from concept to completion.
              </p>
            </div>

            {/* Certification */}
            <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-lg shadow-md border-l-4 border-primary-400">
              <div className="flex items-center gap-3">
                <FaCertificate className="text-primary-400 text-2xl" />
                <div>
                  <p className="font-semibold text-white">Certified & Licensed</p>
                  <p className="text-gray-300">ECRA/ESA Certification: 7005451</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:scale-105 hover:bg-white/15 transition-all duration-300 border border-white/20">
              <div className="w-16 h-16 bg-primary-500/20 rounded-lg flex items-center justify-center mb-4 border border-primary-400/30">
                <FaAward className="text-primary-400 text-3xl" />
              </div>
              <h4 className="heading-3 text-xl mb-3 text-white">Excellence</h4>
              <p className="text-gray-300">
                Committed to delivering the highest quality workmanship in every project we undertake.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:scale-105 hover:bg-white/15 transition-all duration-300 border border-white/20">
              <div className="w-16 h-16 bg-primary-500/20 rounded-lg flex items-center justify-center mb-4 border border-primary-400/30">
                <FaUsers className="text-primary-400 text-3xl" />
              </div>
              <h4 className="heading-3 text-xl mb-3 text-white">Expert Team</h4>
              <p className="text-gray-300">
                A wide array of in-house specialists ready to tackle any automation challenge.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:scale-105 hover:bg-white/15 transition-all duration-300 border border-white/20">
              <div className="w-16 h-16 bg-primary-500/20 rounded-lg flex items-center justify-center mb-4 border border-primary-400/30">
                <FaLightbulb className="text-primary-400 text-3xl" />
              </div>
              <h4 className="heading-3 text-xl mb-3 text-white">Innovation</h4>
              <p className="text-gray-300">
                Leveraging the latest technology to provide cutting-edge automation solutions.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:scale-105 hover:bg-white/15 transition-all duration-300 border border-white/20">
              <div className="w-16 h-16 bg-primary-500/20 rounded-lg flex items-center justify-center mb-4 border border-primary-400/30">
                <FaCertificate className="text-primary-400 text-3xl" />
              </div>
              <h4 className="heading-3 text-xl mb-3 text-white">Certified</h4>
              <p className="text-gray-300">
                Fully licensed and certified to meet all industry standards and regulations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

