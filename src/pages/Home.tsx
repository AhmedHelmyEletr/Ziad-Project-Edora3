import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Users, BookOpen, Award, ArrowRight, Target, BarChart2, MessageSquare } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            The Future of School Management is Here
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Edora is a comprehensive platform designed to streamline education, connect teachers and students, and keep parents informed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-transform transform hover:scale-105"
            >
              Get Started as Admin
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/teacher-login"
              className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-transform transform hover:scale-105"
            >
              Teacher Login
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-4">
              <h3 className="text-4xl font-bold text-blue-600">150+</h3>
              <p className="text-gray-600 mt-2">Schools Empowered</p>
            </div>
            <div className="p-4">
              <h3 className="text-4xl font-bold text-blue-600">10,000+</h3>
              <p className="text-gray-600 mt-2">Active Teachers</p>
            </div>
            <div className="p-4">
              <h3 className="text-4xl font-bold text-blue-600">50,000+</h3>
              <p className="text-gray-600 mt-2">Engaged Students</p>
            </div>
            <div className="p-4">
              <h3 className="text-4xl font-bold text-blue-600">98%</h3>
              <p className="text-gray-600 mt-2">Parent Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Powerful Features for Modern Education
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage your educational institution efficiently.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard icon={<Users className="h-8 w-8 text-blue-600" />} title="Teacher Management" description="Comprehensive teacher profiles, automatic email generation, and performance tracking." />
            <FeatureCard icon={<BookOpen className="h-8 w-8 text-green-600" />} title="Student Tracking" description="Monitor attendance, manage exam scores, and maintain detailed student records with ease." />
            <FeatureCard icon={<Award className="h-8 w-8 text-purple-600" />} title="Parent Portal" description="Secure parent access to view their children's academic progress, attendance, and exam results." />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple Steps to Get Started
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A streamlined process for every role in your institution.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <Step number="1" title="Admin Setup" description="Register your school, add teachers, and configure classes and subjects in minutes." />
            <Step number="2" title="Teacher Engagement" description="Teachers log in to manage their profiles, create exams, and update student grades." />
            <Step number="3" title="Parent Monitoring" description="Parents can securely log in to view their child's performance and stay updated." />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Users Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real feedback from educators and parents who love Edora.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TestimonialCard quote="Edora has revolutionized how we manage our school. It's intuitive, powerful, and has saved us countless hours." author="Mr. Ahmed" role="Principal" />
            <TestimonialCard quote="As a teacher, I find the platform incredibly helpful for tracking my students' progress and communicating with parents." author="Mrs. Fatima" role="Teacher" />
            <TestimonialCard quote="The parent portal is fantastic! I can easily check my son's grades and attendance from anywhere." author="Ali Hassan" role="Parent" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your School?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of educators who trust Edora to manage their institutions.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center px-8 py-3 border-2 border-white text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50 transition-transform transform hover:scale-105"
          >
            Get Started Today
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Edora</h3>
              <p className="text-gray-400">The complete school management solution.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#features" className="text-gray-400 hover:text-white">Features</a></li>
                <li><a href="#how-it-works" className="text-gray-400 hover:text-white">How It Works</a></li>
                <li><a href="#testimonials" className="text-gray-400 hover:text-white">Testimonials</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <p className="text-gray-400">support@edora.com</p>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} Edora. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Helper components for cleaner structure

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow transform hover:-translate-y-2">
    <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-semibold text-gray-900 mb-4">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const Step: React.FC<{ number: string; title: string; description: string }> = ({ number, title, description }) => (
  <div>
    <div className="flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mx-auto mb-6">
      <span className="text-2xl font-bold">{number}</span>
    </div>
    <h3 className="text-xl font-semibold text-gray-900 mb-4">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const TestimonialCard: React.FC<{ quote: string; author: string; role: string }> = ({ quote, author, role }) => (
  <div className="bg-white rounded-xl shadow-lg p-8">
    <MessageSquare className="h-8 w-8 text-blue-500 mb-4" />
    <p className="text-gray-600 mb-6">"{quote}"</p>
    <div>
      <p className="font-semibold text-gray-900">{author}</p>
      <p className="text-sm text-gray-500">{role}</p>
    </div>
  </div>
);

export default Home;
