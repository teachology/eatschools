import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle, Clock, ArrowRight, BookOpen, Video, FileText } from 'lucide-react';

const DailyTasksPage = () => {
  // Example data for program structure
  const programPhases = [
    {
      id: 1,
      name: 'Foundation Phase',
      days: '1-70',
      description: 'Building core physics concepts and fundamental problem-solving skills.',
      color: 'bg-blue-600',
      topics: ['Mechanics', 'Kinematics', 'Forces', 'Energy Principles'],
    },
    {
      id: 2,
      name: 'Development Phase',
      days: '71-140',
      description: 'Expanding knowledge with intermediate concepts and more complex problem types.',
      color: 'bg-green-600',
      topics: ['Waves', 'Thermodynamics', 'Basic Electricity', 'Magnetism'],
    },
    {
      id: 3,
      name: 'Advanced Phase',
      days: '141-210',
      description: 'Mastering advanced concepts and tackling challenging problem scenarios.',
      color: 'bg-amber-500',
      topics: ['Advanced Electricity', 'Modern Physics', 'Quantum Principles', 'Relativity'],
    },
    {
      id: 4,
      name: 'Mastery Phase',
      days: '211-280',
      description: 'Comprehensive review, test preparation, and mastery of all physics domains.',
      color: 'bg-red-600',
      topics: ['Comprehensive Review', 'Exam Techniques', 'Advanced Problem Sets', 'Practical Applications'],
    },
  ];

  // Example daily task structure
  const sampleDay = {
    day: 42,
    phase: 'Foundation Phase',
    topic: 'Newton\'s Second Law of Motion',
    tasks: [
      { type: 'Reading', title: 'Encyclopedia Volume 1, pp. 156-162', icon: <BookOpen className="h-5 w-5" /> },
      { type: 'Video Lesson', title: 'Understanding Force and Acceleration', icon: <Video className="h-5 w-5" /> },
      { type: 'Problem Set', title: '10 practice problems with video solutions', icon: <FileText className="h-5 w-5" /> },
    ],
    timeEstimate: '90 minutes',
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              280-Day Physics Program
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              A structured daily approach to mastering physics, designed by the Father of Dragons
              to transform students into physics masters through consistent, focused effort.
            </p>
            <div className="inline-flex items-center px-6 py-3 bg-red-600 text-white font-medium rounded-md">
              <Calendar className="mr-2 h-5 w-5" />
              280 Days to Physics Mastery
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
            {programPhases.map((phase) => (
              <div key={phase.id} className="bg-white bg-opacity-10 rounded-lg p-6 backdrop-blur-sm">
                <div className={`${phase.color} h-2 w-16 rounded-full mb-4`}></div>
                <h3 className="text-xl font-bold mb-2">{phase.name}</h3>
                <p className="text-sm text-gray-300 mb-4">Days {phase.days}</p>
                <p className="text-gray-400 text-sm mb-4">{phase.description}</p>
                <div className="space-y-1">
                  {phase.topics.map((topic, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-300">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Benefits */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-white">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why a 280-Day Program?
            </h2>
            <p className="text-lg text-gray-600">
              Designed to transform how students learn physics through structure,
              consistency, and comprehensive coverage of the curriculum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <BenefitCard
              icon={
                <svg className="h-12 w-12 text-red-600\" viewBox="0 0 24 24\" fill="none\" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z\" stroke="currentColor\" strokeWidth="2\" strokeLinecap="round\" strokeLinejoin="round" />
                </svg>
              }
              title="Manageable Daily Progress"
              description="Break down the extensive physics curriculum into manageable daily tasks that build on each other progressively."
            />
            <BenefitCard
              icon={
                <svg className="h-12 w-12 text-red-600\" viewBox="0 0 24 24\" fill="none\" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 12L11 14L15 10M12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3Z\" stroke="currentColor\" strokeWidth="2\" strokeLinecap="round\" strokeLinejoin="round" />
                </svg>
              }
              title="Consistent Learning Habit"
              description="Develop a daily physics habit that ensures continuous progress and reinforcement of concepts through regular practice."
            />
            <BenefitCard
              icon={
                <svg className="h-12 w-12 text-red-600\" viewBox="0 0 24 24\" fill="none\" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13 10V3L4 14H11V21L20 10H13Z\" stroke="currentColor\" strokeWidth="2\" strokeLinecap="round\" strokeLinejoin="round" />
                </svg>
              }
              title="Comprehensive Coverage"
              description="Complete coverage of all physics domains, ensuring no concept is left behind and all exam topics are thoroughly understood."
            />
          </div>
        </div>
      </section>

      {/* Sample Day */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              A Day in the Program
            </h2>
            <p className="text-lg text-gray-600">
              Each day follows a structured format designed to maximize learning
              and retention of physics concepts.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-red-600 to-red-800 py-6 px-8 text-white">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold">Day {sampleDay.day}</h3>
                  <p className="text-red-100">{sampleDay.phase}</p>
                </div>
                <div className="bg-white/20 px-4 py-2 rounded-full flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  <span className="text-sm">{sampleDay.timeEstimate}</span>
                </div>
              </div>
            </div>
            <div className="p-8">
              <h4 className="text-xl font-bold text-slate-900 mb-6">
                {sampleDay.topic}
              </h4>
              <div className="space-y-6">
                {sampleDay.tasks.map((task, index) => (
                  <div key={index} className="flex">
                    <div className="mr-4 bg-red-100 rounded-full h-10 w-10 flex items-center justify-center text-red-600 flex-shrink-0">
                      {task.icon}
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900">{task.type}</h5>
                      <p className="text-gray-600">{task.title}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-gray-200 text-center">
                <p className="text-gray-600 mb-4">
                  Access this day's materials through the LMS portal.
                </p>
                <a
                  href="https://eatschools.com/eat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 transition-colors"
                >
                  View in LMS
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Progress */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-white">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Your Journey to Physics Mastery
            </h2>
            <p className="text-lg text-gray-600">
              Track your progress through the 280-day program and watch as your
              physics knowledge transforms over time.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Progress Bar */}
            <div className="h-4 bg-gray-200 rounded-full mb-12 relative">
              <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-600 via-amber-500 to-red-600 rounded-full" style={{ width: '25%' }}></div>
              
              {/* Markers */}
              {[0, 25, 50, 75, 100].map((position, index) => (
                <div key={index} className="absolute top-6" style={{ left: `${position}%`, transform: 'translateX(-50%)' }}>
                  <div className={`w-4 h-4 rounded-full ${position <= 25 ? 'bg-red-600' : 'bg-gray-300'} mb-2 mx-auto`}></div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-800">Day {Math.round(position * 2.8)}</p>
                    <p className="text-xs text-gray-500">
                      {position === 0 && 'Start'}
                      {position === 25 && 'Foundation'}
                      {position === 50 && 'Development'}
                      {position === 75 && 'Advanced'}
                      {position === 100 && 'Mastery'}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
              <div className="bg-slate-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  What You'll Learn
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span className="text-gray-700">Comprehensive understanding of all physics domains</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span className="text-gray-700">Problem-solving strategies for all question types</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span className="text-gray-700">Mathematical foundations required for physics</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span className="text-gray-700">Exam-taking techniques and time management</span>
                  </li>
                </ul>
              </div>
              <div className="bg-slate-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Success Tips
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-amber-500 mr-2 mt-0.5" />
                    <span className="text-gray-700">Complete each day's tasks without skipping</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-amber-500 mr-2 mt-0.5" />
                    <span className="text-gray-700">Watch all video explanations, even for problems you solve correctly</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-amber-500 mr-2 mt-0.5" />
                    <span className="text-gray-700">Review previous days' concepts regularly</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-amber-500 mr-2 mt-0.5" />
                    <span className="text-gray-700">Participate in discussion forums for challenging topics</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 px-4 md:px-6 bg-gradient-to-r from-red-600 to-red-800 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full opacity-10"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-white rounded-full opacity-10"></div>
        </div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Begin Your 280-Day Journey
            </h2>
            <p className="text-xl mb-8">
              Join your fellow dragons in mastering physics through our structured
              daily program. Access all materials through our LMS portal.
            </p>
            <a
              href="https://eatschools.com/eat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-white text-red-700 font-bold rounded-md hover:bg-amber-300 transition-colors text-lg"
            >
              Start Your Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

const BenefitCard = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) => {
  return (
    <div className="text-center p-6">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default DailyTasksPage;