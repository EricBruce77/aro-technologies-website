import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DashboardLayout from '@/components/DashboardLayout';
import { capabilities } from '@/data/capabilities';
import { FaCheckCircle, FaArrowRight, FaCog } from 'react-icons/fa';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return capabilities.map((capability) => ({
    slug: capability.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const capability = capabilities.find((c) => c.slug === slug);

  if (!capability) {
    return {
      title: 'Capability Not Found',
    };
  }

  return {
    title: `${capability.title} | ARO Technologies Inc.`,
    description: capability.summary,
    keywords: `${capability.title}, industrial automation, ${capability.tools.slice(0, 3).join(', ')}, ARO Technologies`,
  };
}

export default async function CapabilityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const capability = capabilities.find((c) => c.slug === slug);

  if (!capability) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <DashboardLayout
        breadcrumbs={[
          { label: 'Capabilities', href: '/#capabilities' },
          { label: capability.title, href: `/capabilities/${capability.slug}` },
        ]}
      >
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-industrial-dark via-industrial-steel to-primary-900 text-white py-20">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-primary-600 rounded-xl flex items-center justify-center">
                  <capability.icon className="text-3xl" />
                </div>
                <div>
                  <p className="text-primary-300 text-sm font-semibold mb-1">CAPABILITY</p>
                  <h1 className="heading-1 text-white">{capability.title}</h1>
                </div>
              </div>
              <p className="text-xl text-gray-200 leading-relaxed">
                {capability.description}
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        {capability.stats && (
          <section className="bg-white py-12 border-b">
            <div className="container-custom px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {capability.stats.map((stat, index) => (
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
                  {capability.summary}
                </p>
                <h3 className="text-xl font-bold text-industrial-dark mb-4">Core Capabilities</h3>
                <ul className="space-y-3">
                  {capability.details.map((detail, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <FaCheckCircle className="text-primary-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-industrial-dark mb-6">
                  Why Choose Our {capability.title}
                </h3>
                <ul className="space-y-4">
                  {capability.benefits.map((benefit, index) => (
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

        {/* Process Overview Section */}
        {capability.processOverview && (
          <section className="section-padding bg-primary-50">
            <div className="container-custom px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="heading-2 text-industrial-dark mb-6">Our Approach</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {capability.processOverview}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Detailed Capabilities Section */}
        <section className="section-padding bg-white">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            <h2 className="heading-2 text-industrial-dark text-center mb-12">
              {capability.title} Expertise
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {capability.expandedDetails.map((detail, index) => (
                <div key={index} className="card">
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-industrial-dark mb-4">
                      {detail.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {detail.description}
                    </p>
                    <ul className="space-y-2">
                      {detail.items.map((item, idx) => (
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

        {/* Tools & Technologies Section */}
        <section className="section-padding bg-navy-gradient text-white">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            <h2 className="heading-2 text-center mb-4">Tools & Technologies</h2>
            <p className="text-xl text-gray-300 text-center mb-12 max-w-3xl mx-auto">
              We leverage industry-leading tools to deliver exceptional results
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {capability.tools.map((tool, index) => (
                <span
                  key={index}
                  className="px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white font-medium hover:bg-white/20 transition-colors"
                >
                  {tool}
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
                <FaCog className="text-3xl" />
              </div>
              <h2 className="heading-2 mb-6">Let's Work Together</h2>
              <p className="text-xl text-primary-100 mb-8">
                Our {capability.title.toLowerCase()} team is ready to help with your next project.
                Contact us to learn more about how we can support your automation needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/#contact"
                  className="btn-secondary inline-block text-lg px-10 py-4"
                >
                  Get in Touch
                </Link>
                <Link
                  href="/#capabilities"
                  className="bg-transparent hover:bg-white/10 text-white px-10 py-4 rounded-lg font-semibold transition-all duration-300 border border-white/50 inline-flex items-center justify-center gap-2"
                >
                  View All Capabilities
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
