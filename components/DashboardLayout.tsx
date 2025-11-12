import Link from 'next/link';
import { FaHome, FaChevronRight, FaArrowLeft } from 'react-icons/fa';
import { ReactNode } from 'react';

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface DashboardLayoutProps {
  breadcrumbs: BreadcrumbItem[];
  children: ReactNode;
}

export default function DashboardLayout({ breadcrumbs, children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-primary-50/10 to-gray-50 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-40 right-20 w-[600px] h-[600px] bg-primary-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-20 w-[500px] h-[500px] bg-industrial-steel rounded-full blur-3xl"></div>
      </div>

      {/* Spacer for fixed navbar */}
      <div className="h-20"></div>

      {/* Sticky Navigation Container */}
      <div className="sticky top-20 z-30">
        {/* Combined Navigation Bar */}
        <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 shadow-lg">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            {/* Back to Home Link */}
            <div className="border-b border-white/10 py-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-white hover:text-primary-100 transition-colors font-medium group"
              >
                <FaArrowLeft className="text-sm group-hover:-translate-x-1 transition-transform" />
                <span>Back to Home</span>
              </Link>
            </div>

            {/* Breadcrumbs */}
            <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm py-3">
              <Link
                href="/"
                className="text-white/90 hover:text-white transition-colors flex items-center gap-1.5 font-medium"
              >
                <FaHome className="text-sm" />
                <span>Home</span>
              </Link>
              {breadcrumbs.map((crumb, index) => (
                <div key={index} className="flex items-center gap-x-2">
                  <FaChevronRight className="text-white/50 text-xs" />
                  {index === breadcrumbs.length - 1 ? (
                    <span className="text-white font-semibold">{crumb.label}</span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="text-white/90 hover:text-white transition-colors font-medium"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Main Content */}
      {children}
    </div>
  );
}
