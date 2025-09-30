'use client';

import { BookOpen, Users, Award, Clock, Target, Zap } from 'lucide-react';

export default function AboutSection() {
  const features = [
    {
      icon: BookOpen,
      title: 'Expert-Led Courses',
      description: 'Learn from industry professionals with years of real-world experience in their respective fields.'
    },
    {
      icon: Users,
      title: 'Role-Based Learning',
      description: 'Personalized learning paths designed specifically for your role and career aspirations.'
    },
    {
      icon: Award,
      title: 'Industry Certificates',
      description: 'Earn recognized certificates that boost your professional credibility and career prospects.'
    },
    {
      icon: Clock,
      title: 'Flexible Schedule',
      description: 'Study at your own pace with 24/7 access to course materials and recorded sessions.'
    },
    {
      icon: Target,
      title: 'Practical Projects',
      description: 'Apply your knowledge through hands-on projects that mirror real-world scenarios.'
    },
    {
      icon: Zap,
      title: 'Interactive Learning',
      description: 'Engage with dynamic content, quizzes, and peer discussions for enhanced learning.'
    }
  ];

  const values = [
    {
      title: 'Excellence',
      description: 'We strive for the highest quality in education and student experience.'
    },
    {
      title: 'Innovation',
      description: 'Embracing cutting-edge technology to enhance the learning journey.'
    },
    {
      title: 'Accessibility',
      description: 'Making quality education available to learners from all backgrounds.'
    },
    {
      title: 'Community',
      description: 'Building a supportive network of learners and industry professionals.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About <span className="gradient-text">CPS Academy</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We are dedicated to transforming the way professionals learn and grow in their careers. 
            Our comprehensive platform combines cutting-edge technology with expert instruction 
            to deliver unparalleled educational experiences.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To empower professionals worldwide with the skills, knowledge, and confidence 
                they need to excel in their careers and make a meaningful impact in their industries.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe that quality education should be accessible, engaging, and directly 
                applicable to real-world challenges. Our role-based approach ensures that every 
                learner receives content tailored to their specific needs and career goals.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                {values.map((value, index) => (
                  <div key={index} className="text-center">
                    <h4 className="font-bold text-gray-900 mb-2">{value.title}</h4>
                    <p className="text-sm text-gray-600">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg card-hover border border-gray-100"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Making an Impact Worldwide
            </h3>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Join thousands of professionals who have transformed their careers with CPS Academy
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">150+</div>
              <div className="text-lg opacity-90">Countries Reached</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">50K+</div>
              <div className="text-lg opacity-90">Courses Completed</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">98%</div>
              <div className="text-lg opacity-90">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">24/7</div>
              <div className="text-lg opacity-90">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}