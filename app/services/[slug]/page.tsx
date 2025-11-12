import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DashboardLayout from '@/components/DashboardLayout';
import { services } from '@/data/services';
import { FaCheckCircle, FaArrowRight, FaTools } from 'react-icons/fa';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: `${service.title} | ARO Technologies Inc.`,
    description: service.summary,
    keywords: `${service.title}, industrial automation, ${service.technologies.join(', ')}, ARO Technologies`,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <DashboardLayout
        breadcrumbs={[
          { label: 'Services', href: '/#services' },
          { label: service.title, href: `/services/${service.slug}` },
        ]}
      >
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-industrial-dark via-industrial-steel to-primary-900 text-white py-20">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-primary-600 rounded-xl flex items-center justify-center">
                  <service.icon className="text-3xl" />
                </div>
                <div>
                  <p className="text-primary-300 text-sm font-semibold mb-1">SERVICE</p>
                  <h1 className="heading-1 text-white">{service.title}</h1>
                </div>
              </div>
              <p className="text-xl text-gray-200 leading-relaxed">
                {service.description}
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        {service.stats && (
          <section className="bg-white py-12 border-b">
            <div className="container-custom px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {service.stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-4xl font-bold text-primary-600 mb-2">
                      {stat.value}
                    </div>
                    <div className="text-gray-600 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Overview Section */}
        <section className="section-padding bg-white">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="heading-2 text-industrial-dark mb-6">Overview</h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {service.summary}
                </p>
                <h3 className="text-xl font-bold text-industrial-dark mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <FaCheckCircle className="text-primary-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-industrial-dark mb-6">
                  Benefits of Our {service.title}
                </h3>
                <ul className="space-y-4">
                  {service.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-primary-600 font-bold mt-1">✓</span>
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Features Section */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            <h2 className="heading-2 text-industrial-dark text-center mb-12">
              Our {service.title} Capabilities
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {service.detailedFeatures.map((feature, index) => (
                <div key={index} className="card">
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-industrial-dark mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {feature.description}
                    </p>
                    <ul className="space-y-2">
                      {feature.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-700">
                          <span className="text-primary-600 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Steps Section */}
        {service.processSteps && (
          <section className="section-padding bg-white">
            <div className="container-custom px-4 sm:px-6 lg:px-8">
              <h2 className="heading-2 text-industrial-dark text-center mb-4">
                Our Process
              </h2>
              <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                We follow a proven methodology to ensure successful project delivery
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {service.processSteps.map((step, index) => (
                  <div key={index} className="relative">
                    <div className="bg-primary-50 rounded-xl p-6 h-full border-l-4 border-primary-600">
                      <h3 className="text-lg font-bold text-industrial-dark mb-3">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Technologies Section */}
        <section className="section-padding bg-navy-gradient text-white">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            <h2 className="heading-2 text-center mb-4">Technologies We Use</h2>
            <p className="text-xl text-gray-300 text-center mb-12 max-w-3xl mx-auto">
              We work with industry-leading platforms and tools
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {service.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white font-medium hover:bg-white/20 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-primary-600 text-white">
          <div className="container-custom px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                <FaTools className="text-3xl" />
              </div>
              <h2 className="heading-2 mb-6">Ready to Get Started?</h2>
              <p className="text-xl text-primary-100 mb-8">
                Contact us today to discuss your {service.title.toLowerCase()} needs.
                Our team of experts is ready to help bring your automation project to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/#contact"
                  className="btn-secondary inline-block text-lg px-10 py-4"
                >
                  Request a Quote
                </Link>
                <Link
                  href="/#services"
                  className="bg-transparent hover:bg-white/10 text-white px-10 py-4 rounded-lg font-semibold transition-all duration-300 border border-white/50 inline-flex items-center justify-center gap-2"
                >
                  View All Services
                  <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </DashboardLayout>
      <Footer />
    </main>
  );
}
