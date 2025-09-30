'use client';

import { BookOpen, Clock, Users, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CoursesSection() {
  const courses = [
    {
      id: 1,
      title: 'Full Stack Web Development',
      description: 'Master modern web development with React, Node.js, and databases. Build real-world applications from scratch.',
      level: 'Intermediate',
      duration: '12 weeks',
      students: 2847,
      rating: 4.9,
      price: '$299',
      image: '/api/placeholder/400/250',
      tags: ['React', 'Node.js', 'MongoDB', 'JavaScript'],
      instructor: 'Sarah Johnson',
      modules: 24
    },
    {
      id: 2,
      title: 'Digital Marketing Mastery',
      description: 'Comprehensive digital marketing course covering SEO, SEM, social media, and analytics for modern marketers.',
      level: 'Beginner',
      duration: '8 weeks',
      students: 1923,
      rating: 4.8,
      price: '$199',
      image: '/api/placeholder/400/250',
      tags: ['SEO', 'Social Media', 'Analytics', 'Content'],
      instructor: 'Michael Chen',
      modules: 16
    },
    {
      id: 3,
      title: 'Data Science & Analytics',
      description: 'Learn Python, machine learning, and data visualization to become a skilled data scientist.',
      level: 'Advanced',
      duration: '16 weeks',
      students: 1456,
      rating: 4.9,
      price: '$399',
      image: '/api/placeholder/400/250',
      tags: ['Python', 'ML', 'Pandas', 'Visualization'],
      instructor: 'Dr. Emily Rodriguez',
      modules: 32
    },
    {
      id: 4,
      title: 'UI/UX Design Fundamentals',
      description: 'Create beautiful, user-centered designs using industry-standard tools and methodologies.',
      level: 'Beginner',
      duration: '10 weeks',
      students: 3241,
      rating: 4.7,
      price: '$249',
      image: '/api/placeholder/400/250',
      tags: ['Figma', 'Adobe XD', 'Prototyping', 'Research'],
      instructor: 'Alex Thompson',
      modules: 20
    },
    {
      id: 5,
      title: 'Cloud Computing with AWS',
      description: 'Master Amazon Web Services and cloud architecture for scalable applications.',
      level: 'Intermediate',
      duration: '14 weeks',
      students: 1867,
      rating: 4.8,
      price: '$349',
      image: '/api/placeholder/400/250',
      tags: ['AWS', 'EC2', 'Lambda', 'DevOps'],
      instructor: 'David Kim',
      modules: 28
    },
    {
      id: 6,
      title: 'Mobile App Development',
      description: 'Build native mobile apps for iOS and Android using React Native and modern development practices.',
      level: 'Intermediate',
      duration: '12 weeks',
      students: 2134,
      rating: 4.8,
      price: '$329',
      image: '/api/placeholder/400/250',
      tags: ['React Native', 'iOS', 'Android', 'Firebase'],
      instructor: 'Lisa Wang',
      modules: 24
    }
  ];

  const categories = [
    { name: 'All Courses', count: courses.length, active: true },
    { name: 'Development', count: 3, active: false },
    { name: 'Design', count: 1, active: false },
    { name: 'Marketing', count: 1, active: false },
    { name: 'Data Science', count: 1, active: false }
  ];

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Popular <span className="gradient-text">Courses</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Discover our comprehensive selection of courses designed by industry experts 
            to help you master in-demand skills and advance your career.
          </p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  category.active
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mb-12">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden card-hover"
            >
              {/* Course Image */}
              <div className="relative h-48 bg-gradient-to-br from-blue-100 to-purple-100">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                    <BookOpen className="h-10 w-10 text-white" />
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(course.level)}`}>
                    {course.level}
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-white rounded-lg px-3 py-1 shadow-md">
                  <span className="text-lg font-bold text-gray-900">{course.price}</span>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-700">{course.rating}</span>
                    <span className="text-sm text-gray-500">({course.students} students)</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {course.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                  {course.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {course.tags.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                  {course.tags.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg font-medium">
                      +{course.tags.length - 3} more
                    </span>
                  )}
                </div>

                {/* Course Info */}
                <div className="flex items-center justify-between mb-6 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <BookOpen className="h-4 w-4" />
                    <span>{course.modules} modules</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{course.students.toLocaleString()} enrolled</span>
                  </div>
                </div>

                {/* Instructor */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">
                        {course.instructor.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <span className="text-sm text-gray-700 font-medium">{course.instructor}</span>
                  </div>
                  
                  <Link
                    href={`/courses/${course.id}`}
                    className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-200"
                  >
                    <span>View Course</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Courses Button */}
        <div className="text-center">
          <Link
            href="/courses"
            className="btn-primary inline-flex items-center space-x-2 text-lg px-8 py-4"
          >
            <span>View All Courses</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}