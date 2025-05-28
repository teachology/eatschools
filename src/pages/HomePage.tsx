import React from 'react';
import { Link } from 'react-router-dom';
import { Flag as Flare, BookOpen, Calendar, Video, ArrowRight, Sparkles } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import TestimonialCard from '../components/TestimonialCard';

const HomePage = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Ahmed Hassan',
      text: 'Mr. Bebawy\'s teaching method completely changed my understanding of physics. The daily tasks helped me build my knowledge step by step.',
      grade: 'Grade 12 Student',
      avatar: 'https://images.pexels.com/photos/1462980/pexels-photo-1462980.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    },
    {
      id: 2,
      name: 'Nour Ibrahim',
      text: 'The Daily Physics Encyclopedia is an incredible resource. Mr. Bebawy\'s video explanations make even the most complex concepts clear.',
      grade: 'Grade 11 Student',
      avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    },
    {
      id: 3,
      name: 'Omar Mahmoud',
      text: 'Being one of Mr. Bebawy\'s "dragons" has been the highlight of my academic journey. His structured program helped me excel in physics.',
      grade: 'Former Student',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    },
  ];

  return (
    <div className="w-full">
      <HeroSection />

      {/* About Section */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Meet the Father of the Dragons
            </h2>
            <p className="text-lg text-gray-300">
              I am Mr. Mina Bebawy, a passionate physics teacher dedicated to transforming
              how secondary students learn and master physics concepts. My students
              are my dragons, and together we conquer the world of physics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <FeatureCard
              icon={<BookOpen className="h-8 w-8 text-amber-400" />}
              title="Daily Physics Encyclopedia"
              description="A comprehensive 4-volume resource with 2528 pages covering all physics concepts for secondary students."
              link="/encyclopedia"
            />
            <FeatureCard
              icon={<Calendar className="h-8 w-8 text-amber-400" />}
              title="280-Day Program"
              description="A structured learning program dividing the academic syllabus into daily tasks over 280 days."
              link="/daily-tasks"
            />
            <FeatureCard
              icon={<Video className="h-8 w-8 text-amber-400" />}
              title="Video Solutions"
              description="Detailed video explanations for every question, ensuring students understand the solutions."
              link="https://eatschools.com/eat"
              external
            />
          </div>
        </div>
      </section>

      {/* Encyclopedia Highlight */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Daily Physics Encyclopedia
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                A revolutionary resource spanning 4 comprehensive volumes and 2528 pages,
                containing all the physics knowledge secondary students need to excel.
              </p>
              <ul className="space-y-3 mb-8">
                <FeatureItem text="4 volumes of comprehensive physics knowledge" />
                <FeatureItem text="2528 pages of detailed explanations and examples" />
                <FeatureItem text="Questions from all available sources" />
                <FeatureItem text="Video solutions for every question" />
              </ul>
              <Link
                to="/encyclopedia"
                className="inline-flex items-center px-6 py-3 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition-colors group"
              >
                Explore the Encyclopedia
                <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="order-1 md:order-2">
              <div className="relative">
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-red-500 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-amber-500 rounded-full opacity-20 animate-pulse delay-1000"></div>
                <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-lg shadow-xl">
                  <div className="grid grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((volume) => (
                      <div
                        key={volume}
                        className="bg-white p-4 rounded shadow-md transform hover:scale-105 transition-transform"
                      >
                        <div className="h-40 bg-gradient-to-r from-red-600 to-red-800 rounded flex items-center justify-center text-white font-bold">
                          Volume {volume}
                        </div>
                        <p className="mt-2 text-center text-gray-800 font-medium">
                          632 Pages
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 text-center">
                    <span className="inline-block px-4 py-2 bg-amber-500 text-white rounded-full text-sm font-medium">
                      2528 Total Pages
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LMS Integration */}
      <section className="py-16 md:py-20 px-4 md:px-6 bg-gradient-to-r from-red-600 to-red-800 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full opacity-10"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-white rounded-full opacity-10"></div>
        </div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Flare className="h-12 w-12 mx-auto mb-6 text-amber-300" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Access Your Learning Portal
            </h2>
            <p className="text-xl mb-8">
              Join your fellow dragons in our dedicated learning management system
              where all physics questions are programmed with detailed video solutions.
            </p>
            <a
              href="https://eatschools.com/eat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-white text-red-700 font-bold rounded-md hover:bg-amber-300 transition-colors text-lg group"
            >
              Enter the Dragons' Portal
              <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Hear From My Dragons
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Success stories from students who have embarked on the journey
              to master physics through our comprehensive program.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 px-4 md:px-6 bg-slate-900 text-white">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Become a Dragon?
            </h2>
            <p className="text-xl mb-8">
              Join our 280-day program and transform your understanding of physics
              with daily structured learning and video explanations.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/daily-tasks"
                className="px-6 py-3 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition-colors"
              >
                Explore the Program
              </Link>
              <a
                href="https://eatschools.com/eat"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-amber-500 text-white font-medium rounded-md hover:bg-amber-600 transition-colors"
              >
                Access LMS
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({
  icon,
  title,
  description,
  link,
  external = false,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  external?: boolean;
}) => {
  const content = (
    <div className="bg-white p-6 rounded-lg shadow-md h-full flex flex-col hover:shadow-xl transition-shadow">
      <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4 flex-grow">{description}</p>
      <div className="flex items-center text-red-600 font-medium">
        Learn More <ArrowRight className="ml-2 h-4 w-4" />
      </div>
    </div>
  );

  if (external) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return <Link to={link}>{content}</Link>;
};

const FeatureItem = ({ text }: { text: string }) => {
  return (
    <li className="flex items-start">
      <Sparkles className="h-5 w-5 text-amber-500 mr-2 mt-0.5" />
      <span className="text-gray-700">{text}</span>
    </li>
  );
};

export default HomePage;