import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DashboardLayout from '@/components/DashboardLayout';
import { projects } from '@/data/projects';
import { FaCheckCircle, FaArrowRight, FaQuoteLeft } from 'react-icons/fa';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} | ARO Technologies Inc.`,
    description: project.description,
    keywords: `${project.title}, ${project.category}, ${project.technologies.join(', ')}, ARO Technologies`,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <DashboardLayout
        breadcrumbs={[
          { label: 'Projects', href: '/#projects' },
          { label: project.title, href: `/projects/${project.slug}` },
        ]}
      >
        {/* Hero Section with Image */}
        <section className="relative h-[400px] bg-gradient-to-br from-industrial-dark to-industrial-steel">
          <div className="absolute inset-0">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover opacity-40"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-industrial-dark/90 to-transparent"></div>
          </div>
          <div className="relative h-full flex items-end">
            <div className="container-custom px-4 sm:px-6 lg:px-8 pb-12">
              <div className="max-w-4xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-primary-600 rounded-xl flex items-center justify-center">
                    <project.icon className="text-white text-3xl" />
                  </div>
                  <div>
                    <p className="text-primary-300 text-sm font-semibold mb-1">{project.category}</p>
                    <h1 className="heading-1 text-white">{project.title}</h1>
                  </div>
                </div>
                <p className="text-xl text-gray-200 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Info Bar */}
        <section className="bg-primary-600 text-white py-6">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-sm text-primary-200 mb-1">Category</div>
                <div className="font-semibold">{project.category}</div>
              </div>
              <div>
                <div className="text-sm text-primary-200 mb-1">Timeline</div>
                <div className="font-semibold">{project.timeline}</div>
              </div>
              <div>
                <div className="text-sm text-primary-200 mb-1">Technologies</div>
                <div className="font-semibold">{project.technologies.length} Systems</div>
              </div>
              <div>
                <div className="text-sm text-primary-200 mb-1">Status</div>
                <div className="font-semibold flex items-center gap-2">
                  <FaCheckCircle /> Completed
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        {project.stats && (
          <section className="bg-white py-12 border-b">
            <div className="container-custom px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-bold text-industrial-dark text-center mb-8">
                Project Results
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {project.stats.map((stat, index) => (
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

        {/* Challenge, Solution, Results Section */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {project.challenge && (
                <div className="card">
                  <div className="p-8">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-red-600 text-2xl font-bold">!</span>
                    </div>
                    <h3 className="text-2xl font-bold text-industrial-dark mb-4">
                      The Challenge
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                </div>
              )}
              {project.solution && (
                <div className="card">
                  <div className="p-8">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-primary-600 text-2xl font-bold">→</span>
                    </div>
                    <h3 className="text-2xl font-bold text-industrial-dark mb-4">
                      Our Solution
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </div>
              )}
              {project.results && (
                <div className="card">
                  <div className="p-8">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                      <FaCheckCircle className="text-green-600 text-2xl" />
                    </div>
                    <h3 className="text-2xl font-bold text-industrial-dark mb-4">
                      The Results
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {project.results}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Key Highlights Section */}
        <section className="section-padding bg-white">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="heading-2 text-industrial-dark text-center mb-12">
                Key Achievements
              </h2>
              <ul className="space-y-4">
                {project.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-4 p-4 bg-primary-50 rounded-lg">
                    <FaCheckCircle className="text-primary-600 text-xl mt-1 flex-shrink-0" />
                    <span className="text-lg text-gray-700">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Technologies Used Section */}
        <section className="section-padding bg-primary-50">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            <h2 className="heading-2 text-industrial-dark text-center mb-12">
              Technologies Used
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-6 py-3 bg-white border border-primary-200 rounded-full text-industrial-dark font-medium shadow-md hover:shadow-lg hover:border-primary-400 transition-all"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Project Details Section */}
        {project.projectDetails && (
          <section className="section-padding bg-white">
            <div className="container-custom px-4 sm:px-6 lg:px-8">
              <h2 className="heading-2 text-industrial-dark text-center mb-12">
                Project Details
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="card">
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-industrial-dark mb-4">
                      Project Scope
                    </h3>
                    <ul className="space-y-2">
                      {project.projectDetails.scope.map((item, index) => (
                        <li key={index} className="flex items-start gap-3 text-gray-700">
                          <span className="text-primary-600 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="card">
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-industrial-dark mb-4">
                      Deliverables
                    </h3>
                    <ul className="space-y-2">
                      {project.projectDetails.deliverables.map((item, index) => (
                        <li key={index} className="flex items-start gap-3 text-gray-700">
                          <span className="text-primary-600 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="card">
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-industrial-dark mb-4">
                      Project Team
                    </h3>
                    <ul className="space-y-2">
                      {project.projectDetails.team.map((member, index) => (
                        <li key={index} className="flex items-start gap-3 text-gray-700">
                          <span className="text-primary-600 mt-1">•</span>
                          <span>{member}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Client Testimonial Section */}
        {project.clientTestimonial && (
          <section className="section-padding bg-navy-gradient text-white">
            <div className="container-custom px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto text-center">
                <FaQuoteLeft className="text-5xl text-primary-400 mb-6 mx-auto opacity-50" />
                <blockquote className="text-2xl text-gray-200 leading-relaxed mb-8 italic">
                  "{project.clientTestimonial.quote}"
                </blockquote>
                <div className="border-t border-white/20 pt-6">
                  <p className="font-semibold text-xl text-white mb-1">
                    {project.clientTestimonial.author}
                  </p>
                  <p className="text-primary-300">
                    {project.clientTestimonial.position}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="section-padding bg-primary-600 text-white">
          <div className="container-custom px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="heading-2 mb-6">Interested in a Similar Project?</h2>
              <p className="text-xl text-primary-100 mb-8">
                We'd love to discuss how we can help with your automation needs.
                Contact us today to start your next project.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/#contact"
                  className="btn-secondary inline-block text-lg px-10 py-4"
                >
                  Request a Quote
                </Link>
                <Link
                  href="/#projects"
                  className="bg-transparent hover:bg-white/10 text-white px-10 py-4 rounded-lg font-semibold transition-all duration-300 border border-white/50 inline-flex items-center justify-center gap-2"
                >
                  View All Projects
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
