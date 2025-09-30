'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { coursesAPI } from '@/lib/api';
import { 
  BookOpen, 
  Clock, 
  Users, 
  Star, 
  Search, 
  Filter, 
  ChevronDown,
  Play,
  Award,
  ArrowRight,
  GraduationCap
} from 'lucide-react';

export default function CoursesPage() {
  const { user, isAuthenticated, getUserRole } = useAuth();
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'development', label: 'Development' },
    { value: 'design', label: 'Design' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'data-science', label: 'Data Science' },
    { value: 'business', label: 'Business' }
  ];

  const levels = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'newest', label: 'Newest' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' }
  ];

  // Mock courses data
  const mockInstructors = [
    {
      name: 'Sarah Johnson',
      bio: 'Senior React Developer with 8+ years of experience',
      email: 'sarah@example.com',
      totalCourses: 12,
      totalStudents: 45000,
      rating: 4.8
    },
    {
      name: 'Mike Chen',
      bio: 'JavaScript Expert and Full-Stack Developer',
      email: 'mike@example.com',
      totalCourses: 8,
      totalStudents: 32000,
      rating: 4.9
    },
    {
      name: 'Emily Rodriguez',
      bio: 'UI/UX Designer with 10+ years in the industry',
      email: 'emily@example.com',
      totalCourses: 15,
      totalStudents: 55000,
      rating: 4.7
    }
  ];

  const mockCourses = [
    {
      id: 1,
      title: 'Complete React Development Bootcamp',
      description: 'Master React from basics to advanced concepts including hooks, context, and testing.',
      category: 'development',
      level: 'intermediate',
      price: 299,
      originalPrice: 399,
      duration: '40 hours',
      students: 2847,
      rating: 4.9,
      instructor: 'Sarah Johnson',
      image: '/api/placeholder/400/250',
      modules: 24,
      lastUpdated: '2024-09-15',
      tags: ['React', 'JavaScript', 'Web Development', 'Frontend'],
      features: ['Lifetime Access', 'Certificate', '30-day Money Back', 'Mobile Access'],
      enrolled: isAuthenticated && getUserRole() === 'student'
    },
    {
      id: 2,
      title: 'Digital Marketing Mastery 2024',
      description: 'Complete guide to digital marketing including SEO, SEM, social media, and analytics.',
      category: 'marketing',
      level: 'beginner',
      price: 199,
      originalPrice: 299,
      duration: '25 hours',
      students: 1923,
      rating: 4.8,
      instructor: 'Michael Chen',
      image: '/api/placeholder/400/250',
      modules: 16,
      lastUpdated: '2024-09-10',
      tags: ['SEO', 'Google Ads', 'Social Media', 'Analytics'],
      features: ['Lifetime Access', 'Certificate', '30-day Money Back', 'Mobile Access'],
      enrolled: false
    },
    {
      id: 3,
      title: 'Data Science with Python',
      description: 'Learn data science, machine learning, and data visualization with Python.',
      category: 'data-science',
      level: 'advanced',
      price: 399,
      originalPrice: 499,
      duration: '60 hours',
      students: 1456,
      rating: 4.9,
      instructor: 'Dr. Emily Rodriguez',
      image: '/api/placeholder/400/250',
      modules: 32,
      lastUpdated: '2024-09-20',
      tags: ['Python', 'Machine Learning', 'Data Analysis', 'Pandas'],
      features: ['Lifetime Access', 'Certificate', '30-day Money Back', 'Mobile Access'],
      enrolled: false
    },
    {
      id: 4,
      title: 'UI/UX Design Fundamentals',
      description: 'Create stunning user interfaces and experiences using modern design principles.',
      category: 'design',
      level: 'beginner',
      price: 249,
      originalPrice: 349,
      duration: '30 hours',
      students: 3241,
      rating: 4.7,
      instructor: 'Alex Thompson',
      image: '/api/placeholder/400/250',
      modules: 20,
      lastUpdated: '2024-09-05',
      tags: ['UI Design', 'UX Research', 'Figma', 'Prototyping'],
      features: ['Lifetime Access', 'Certificate', '30-day Money Back', 'Mobile Access'],
      enrolled: false
    },
    {
      id: 5,
      title: 'AWS Cloud Architecture',
      description: 'Master cloud computing with Amazon Web Services and build scalable applications.',
      category: 'development',
      level: 'intermediate',
      price: 349,
      originalPrice: 449,
      duration: '45 hours',
      students: 1867,
      rating: 4.8,
      instructor: 'David Kim',
      image: '/api/placeholder/400/250',
      modules: 28,
      lastUpdated: '2024-09-12',
      tags: ['AWS', 'Cloud Computing', 'DevOps', 'Architecture'],
      features: ['Lifetime Access', 'Certificate', '30-day Money Back', 'Mobile Access'],
      enrolled: false
    },
    {
      id: 6,
      title: 'Business Analytics & Intelligence',
      description: 'Transform data into business insights using modern analytics tools and techniques.',
      category: 'business',
      level: 'intermediate',
      price: 279,
      originalPrice: 379,
      duration: '35 hours',
      students: 2134,
      rating: 4.6,
      instructor: 'Lisa Wang',
      image: '/api/placeholder/400/250',
      modules: 22,
      lastUpdated: '2024-09-08',
      tags: ['Analytics', 'Business Intelligence', 'Excel', 'Tableau'],
      features: ['Lifetime Access', 'Certificate', '30-day Money Back', 'Mobile Access'],
      enrolled: false
    }
  ];

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const filters = {};
      const result = await coursesAPI.getAll(filters);
      
      if (result.success && result.data?.data) {
        // Transform Strapi data to match our component structure
        const transformedCourses = result.data.data.map(course => ({
          id: course.id,
          title: course.attributes.title,
          description: course.attributes.description,
          category: course.attributes.category,
          level: course.attributes.level,
          price: course.attributes.price,
          originalPrice: course.attributes.originalPrice,
          duration: course.attributes.duration,
          students: course.attributes.students || 0,
          rating: course.attributes.rating || 0,
          reviews: course.attributes.reviews || 0,
          instructor: course.attributes.instructor?.data?.attributes || mockInstructors[0],
          image: course.attributes.image?.data?.attributes?.url || null,
          tags: course.attributes.tags || [],
          lastUpdated: course.attributes.lastUpdated,
          modules: course.attributes.modules?.data?.length || 12
        }));
        
        setCourses(transformedCourses);
      } else {
        // Use mock data as fallback
        setCourses(mockCourses);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
      // Use mock data as fallback
      setCourses(mockCourses);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    filterAndSortCourses();
  }, [searchTerm, selectedCategory, selectedLevel, sortBy, courses]);

  const filterAndSortCourses = () => {
    let filtered = [...courses];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(course => course.category === selectedCategory);
    }

    // Level filter
    if (selectedLevel !== 'all') {
      filtered = filtered.filter(course => course.level === selectedLevel);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.lastUpdated) - new Date(a.lastUpdated);
        case 'rating':
          return b.rating - a.rating;
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'popular':
        default:
          return b.students - a.students;
      }
    });

    setFilteredCourses(filtered);
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const canAccessCourse = (course) => {
    if (!isAuthenticated) return false;
    const role = getUserRole();
    
    // Students can access all courses they're enrolled in
    if (role === 'student') return true;
    
    // Social media managers can view course content but not class records
    if (role === 'social_media_manager') return true;
    
    // Developers have full access
    if (role === 'developer') return true;
    
    // Normal users have limited access
    return false;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="flex items-center space-x-2">
                <GraduationCap className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold gradient-text">CPS Academy</span>
              </Link>
              <nav className="hidden md:flex space-x-8">
                <Link href="/" className="text-gray-600 hover:text-gray-900">Home</Link>
                <Link href="/courses" className="text-blue-600 font-medium">Courses</Link>
                {isAuthenticated && (
                  <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">Dashboard</Link>
                )}
              </nav>
            </div>
          </div>
        </header>

        {/* Loading State */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-6 space-y-4">
                  <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                  <div className="h-4 bg-gray-300 rounded w-full"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold gradient-text">CPS Academy</span>
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-gray-900">Home</Link>
              <Link href="/courses" className="text-blue-600 font-medium">Courses</Link>
              {isAuthenticated ? (
                <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">Dashboard</Link>
              ) : (
                <Link href="/auth/login" className="text-gray-600 hover:text-gray-900">Login</Link>
              )}
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Explore Our <span className="gradient-text">Courses</span>
          </h1>
          <p className="text-lg text-gray-600">
            Discover {courses.length} courses designed to help you master new skills and advance your career.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>

            {/* Level Filter */}
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {levels.map(level => (
                <option key={level.value} value={level.value}>
                  {level.label}
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing {filteredCourses.length} of {courses.length} courses
          </p>
          {isAuthenticated && (
            <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
              Logged in as {getUserRole()}
            </span>
          )}
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {filteredCourses.map((course) => (
              <CourseCard 
                key={course.id} 
                course={course} 
                canAccess={canAccessCourse(course)}
                userRole={getUserRole()}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CourseCard({ course, canAccess, userRole }) {
  const discountPercentage = Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden card-hover">
      {/* Course Image */}
      <div className="relative h-48 bg-gradient-to-br from-blue-100 to-purple-100">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
            <BookOpen className="h-10 w-10 text-white" />
          </div>
        </div>
        
        {/* Level Badge */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${course.level === 'beginner' ? 'bg-green-100 text-green-800' : course.level === 'intermediate' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
            {course.level}
          </span>
        </div>

        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <div className="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded-lg text-sm font-bold">
            -{discountPercentage}%
          </div>
        )}

        {/* Enrolled Badge */}
        {course.enrolled && (
          <div className="absolute bottom-4 left-4 bg-green-500 text-white px-3 py-1 rounded-lg text-sm font-medium">
            Enrolled
          </div>
        )}
      </div>

      {/* Course Content */}
      <div className="p-6">
        {/* Rating and Students */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-700">{course.rating}</span>
            <span className="text-sm text-gray-500">({course.students.toLocaleString()})</span>
          </div>
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <Clock className="h-4 w-4" />
            <span>{course.duration}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
          {course.title}
        </h3>

        {/* Description */}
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

        {/* Price and Modules */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-900">${course.price}</span>
            {course.originalPrice > course.price && (
              <span className="text-lg text-gray-500 line-through">${course.originalPrice}</span>
            )}
          </div>
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <BookOpen className="h-4 w-4" />
            <span>{course.modules} modules</span>
          </div>
        </div>

        {/* Instructor */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">
                {course.instructor.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <span className="text-sm text-gray-700 font-medium">{course.instructor}</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="space-y-2">
          {canAccess ? (
            <Link
              href={`/courses/${course.id}`}
              className="w-full btn-primary flex items-center justify-center space-x-2"
            >
              {course.enrolled ? (
                <>
                  <Play className="h-4 w-4" />
                  <span>Continue Learning</span>
                </>
              ) : (
                <>
                  <span>View Course</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Link>
          ) : (
            <div className="space-y-2">
              <Link
                href="/auth/login"
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <span>Login to Access</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="text-xs text-gray-500 text-center">
                {userRole === 'guest' ? 'Sign in to access course content' : 'Upgrade your plan for full access'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}