import React from 'react';
import { ArrowRight, BookOpen, Check } from 'lucide-react';

const EncyclopediaPage = () => {
  const volumes = [
    {
      id: 1,
      title: 'Volume 1: Mechanics',
      description: 'Covers Newton\'s laws, kinematics, dynamics, energy, momentum, and rotational motion.',
      pages: 632,
      color: 'from-red-600 to-red-800',
      topics: [
        'Kinematics in One Dimension',
        'Kinematics in Two Dimensions',
        'Newton\'s Laws of Motion',
        'Work and Energy',
        'Linear Momentum and Collisions',
        'Circular Motion',
        'Rotational Motion',
      ],
    },
    {
      id: 2,
      title: 'Volume 2: Waves and Thermodynamics',
      description: 'Explores wave phenomena, sound, heat, and thermodynamic principles.',
      pages: 632,
      color: 'from-amber-500 to-amber-700',
      topics: [
        'Oscillatory Motion',
        'Wave Motion',
        'Sound Waves',
        'Temperature and Heat',
        'The Laws of Thermodynamics',
        'Heat Engines and Refrigerators',
        'Phase Changes',
      ],
    },
    {
      id: 3,
      title: 'Volume 3: Electricity and Magnetism',
      description: 'Delves into electric fields, currents, magnetic phenomena, and electromagnetic induction.',
      pages: 632,
      color: 'from-blue-600 to-blue-800',
      topics: [
        'Electric Charge and Electric Field',
        'Gauss\'s Law',
        'Electric Potential',
        'Capacitance',
        'Current and Resistance',
        'Magnetic Fields',
        'Electromagnetic Induction',
      ],
    },
    {
      id: 4,
      title: 'Volume 4: Modern Physics',
      description: 'Covers relativity, quantum mechanics, atomic physics, and nuclear phenomena.',
      pages: 632,
      color: 'from-purple-600 to-purple-800',
      topics: [
        'Special Relativity',
        'Quantum Physics',
        'Atomic Physics',
        'Nuclear Physics',
        'Particle Physics',
        'Astrophysics',
        'Cosmology',
      ],
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Daily Physics Encyclopedia
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              A comprehensive 4-volume, 2528-page collection of physics knowledge,
              problems, and video solutions for secondary school students.
            </p>
            <div className="inline-flex items-center px-6 py-3 bg-red-600 text-white font-medium rounded-md">
              <BookOpen className="mr-2 h-5 w-5" />
              2528 Pages of Physics Excellence
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-16">
            {volumes.map((volume) => (
              <div key={volume.id} className="text-center">
                <div className={`bg-gradient-to-r ${volume.color} h-60 rounded-lg shadow-lg flex items-center justify-center mb-4 transform hover:scale-105 transition-transform`}>
                  <div className="p-6">
                    <h3 className="font-bold text-xl">Volume {volume.id}</h3>
                    <div className="w-16 h-1 bg-white mx-auto my-3"></div>
                    <p className="text-sm">{volume.pages} Pages</p>
                  </div>
                </div>
                <h3 className="font-bold text-lg">{volume.title.split(':')[1]}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volumes Details */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-white">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Inside the Encyclopedia
            </h2>
            <p className="text-lg text-gray-600">
              Each volume is carefully structured to build knowledge progressively,
              from foundational concepts to advanced applications.
            </p>
          </div>

          <div className="space-y-16">
            {volumes.map((volume) => (
              <div key={volume.id} className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className={`md:order-${volume.id % 2 === 0 ? 2 : 1}`}>
                  <div className={`bg-gradient-to-r ${volume.color} p-8 rounded-lg shadow-xl text-white h-full`}>
                    <h3 className="text-2xl font-bold mb-4">{volume.title}</h3>
                    <p className="mb-6">{volume.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded">
                        {volume.pages} Pages
                      </span>
                      <button className="text-white hover:text-amber-300 transition-colors">
                        <ArrowRight className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className={`md:order-${volume.id % 2 === 0 ? 1 : 2}`}>
                  <h3 className="text-2xl font-bold text-slate-900 mb-6">
                    Key Topics Covered
                  </h3>
                  <ul className="space-y-3">
                    {volume.topics.map((topic, index) => (
                      <li key={index} className="flex items-start">
                        <span className={`flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r ${volume.color} flex items-center justify-center mr-3 mt-0.5`}>
                          <Check className="h-3 w-3 text-white" />
                        </span>
                        <span className="text-gray-700">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Encyclopedia Features
            </h2>
            <p className="text-lg text-gray-600">
              What makes the Daily Physics Encyclopedia an invaluable resource
              for secondary school students.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              title="Comprehensive Coverage"
              description="All physics topics required for secondary education, organized logically for progressive learning."
              icon={
                <svg className="h-8 w-8 text-red-600\" viewBox="0 0 24 24\" fill="none\" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 6.25278V19.2528M12 6.25278C10.8321 5.47686 9.24649 5 7.5 5C5.75351 5 4.16789 5.47686 3 6.25278V19.2528C4.16789 18.4769 5.75351 18 7.5 18C9.24649 18 10.8321 18.4769 12 19.2528M12 6.25278C13.1679 5.47686 14.7535 5 16.5 5C18.2465 5 19.8321 5.47686 21 6.25278V19.2528C19.8321 18.4769 18.2465 18 16.5 18C14.7535 18 13.1679 18.4769 12 19.2528\" stroke="currentColor\" strokeWidth="2\" strokeLinecap="round\" strokeLinejoin="round" />
                </svg>
              }
            />
            <FeatureCard
              title="Problem-Focused Approach"
              description="Thousands of problems from various sources, categorized by difficulty and topic for targeted practice."
              icon={
                <svg className="h-8 w-8 text-red-600\" viewBox="0 0 24 24\" fill="none\" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M9 5C9 6.10457 9.89543 7 11 7H13C14.1046 7 15 6.10457 15 5M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5M12 12H15M12 16H15M9 12H9.01M9 16H9.01\" stroke="currentColor\" strokeWidth="2\" strokeLinecap="round\" strokeLinejoin="round" />
                </svg>
              }
            />
            <FeatureCard
              title="Video Solutions"
              description="Every problem comes with a detailed video explanation by Mr. Mina Bebawy, accessible through the LMS."
              icon={
                <svg className="h-8 w-8 text-red-600\" viewBox="0 0 24 24\" fill="none\" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 10L19.5528 7.72361C19.8343 7.58281 20 7.30385 20 7V17C20 17.3038 19.8343 17.5828 19.5528 17.7236L15 20M5 18H14C14.5523 18 15 17.5523 15 17V7C15 6.44772 14.5523 6 14 6H5C4.44772 6 4 6.44772 4 7V17C4 17.5523 4.44772 18 5 18Z\" stroke="currentColor\" strokeWidth="2\" strokeLinecap="round\" strokeLinejoin="round" />
                </svg>
              }
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 px-4 md:px-6 bg-slate-900 text-white">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Access the Encyclopedia?
            </h2>
            <p className="text-xl mb-8">
              All encyclopedia content is available through our learning management system,
              complete with video explanations and daily task organization.
            </p>
            <a
              href="https://eatschools.com/eat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-red-600 text-white font-bold rounded-md hover:bg-red-700 transition-colors group"
            >
              Access Through LMS
              <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default EncyclopediaPage;