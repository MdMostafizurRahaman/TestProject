'use client';

import { Shield, Users, BookOpen, Trophy, Smartphone, Cloud, CheckCircle, ArrowRight } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: 'Role-Based Access Control',
      description: 'Secure authentication system with different access levels for Students, Social Media Managers, Developers, and Normal Users.',
      highlights: ['Secure JWT Authentication', 'Granular Permissions', 'User Role Management', 'Privacy Protection']
    },
    {
      icon: BookOpen,
      title: 'Dynamic Course Management',
      description: 'Comprehensive course and module system with content that adapts based on your role and learning progress.',
      highlights: ['Interactive Modules', 'Progress Tracking', 'Adaptive Content', 'Rich Media Support']
    },
    {
      icon: Users,
      title: 'Collaborative Learning',
      description: 'Connect with peers, join study groups, and learn from industry experts in an engaging community environment.',
      highlights: ['Peer Discussions', 'Expert Mentoring', 'Study Groups', 'Knowledge Sharing']
    },
    {
      icon: Trophy,
      title: 'Achievement System',
      description: 'Earn certificates, badges, and track your learning milestones as you progress through your courses.',
      highlights: ['Digital Certificates', 'Skill Badges', 'Progress Analytics', 'Career Advancement']
    },
    {
      icon: Smartphone,
      title: 'Mobile-Responsive Design',
      description: 'Access your learning materials seamlessly across all devices with our fully responsive platform.',
      highlights: ['Cross-Device Sync', 'Offline Access', 'Touch-Optimized', 'App-Like Experience']
    },
    {
      icon: Cloud,
      title: 'Cloud-Based Platform',
      description: 'Reliable, scalable infrastructure ensuring your learning experience is always available and up-to-date.',
      highlights: ['99.9% Uptime', 'Auto Backups', 'Global CDN', 'Real-time Updates']
    }
  ];

  const roleFeatures = [
    {
      role: 'Students',
      color: 'from-green-500 to-emerald-600',
      features: ['Access to all course materials', 'Watch class recordings', 'Submit assignments', 'Track progress', 'Earn certificates']
    },
    {
      role: 'Social Media Managers',
      color: 'from-pink-500 to-rose-600',
      features: ['Course content overview', 'Marketing materials access', 'Promotional content', 'Analytics dashboard', 'Content scheduling']
    },
    {
      role: 'Developers',
      color: 'from-blue-500 to-indigo-600',
      features: ['Full platform access', 'Technical documentation', 'API integration', 'Code repositories', 'Development tools']
    },
    {
      role: 'Normal Users',
      color: 'from-purple-500 to-violet-600',
      features: ['Basic course browsing', 'Free content access', 'Community participation', 'Newsletter subscription', 'Trial courses']
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Platform <span className="gradient-text">Features</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the powerful features that make CPS Academy the perfect choice 
            for your learning journey. Built with modern technology and user experience in mind.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg card-hover border border-gray-100"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <feature.icon className="h-7 w-7 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed mb-6">
                {feature.description}
              </p>

              <ul className="space-y-2">
                {feature.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Role-Based Features */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Role-Based Learning Experience
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Each user role has tailored access and features designed to optimize their specific needs and learning objectives.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {roleFeatures.map((roleFeature, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br bg-gray-50 border border-gray-200"
              >
                {/* Background gradient accent */}
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${roleFeature.color}`}></div>
                
                <div className="relative">
                  <h4 className={`text-xl font-bold bg-gradient-to-r ${roleFeature.color} bg-clip-text text-transparent mb-4`}>
                    {roleFeature.role}
                  </h4>
                  
                  <ul className="space-y-3">
                    {roleFeature.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-3 text-gray-700">
                        <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${roleFeature.color} flex items-center justify-center flex-shrink-0`}>
                          <CheckCircle className="h-3 w-3 text-white" />
                        </div>
                        <span className="text-sm font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            Built with Modern Technology
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            {[
              { name: 'Next.js', color: 'from-black to-gray-800' },
              { name: 'React', color: 'from-blue-400 to-blue-600' },
              { name: 'Tailwind CSS', color: 'from-cyan-400 to-cyan-600' },
              { name: 'Strapi CMS', color: 'from-purple-500 to-purple-700' },
              { name: 'Node.js', color: 'from-green-500 to-green-700' },
              { name: 'JWT Auth', color: 'from-orange-500 to-orange-700' }
            ].map((tech, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-4 shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-200"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${tech.color} rounded-lg mx-auto mb-3 flex items-center justify-center`}>
                  <span className="text-white font-bold text-sm">
                    {tech.name.split(' ')[0].slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-700">{tech.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Experience These Features?
            </h3>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of learners who are already benefiting from our comprehensive platform features.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center space-x-2">
                <span>Start Free Trial</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-colors duration-200">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}