'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { 
  BookOpen, 
  Clock, 
  Users, 
  Star, 
  Play,
  Download,
  Award,
  CheckCircle,
  Lock,
  ArrowLeft,
  GraduationCap,
  Video,
  FileText,
  Code,
  ChevronRight
} from 'lucide-react';

export default function CourseDetailPage({ params }) {
  const router = useRouter();
  const { user, isAuthenticated, getUserRole } = useAuth();
  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeModule, setActiveModule] = useState(null);
  const [userProgress, setUserProgress] = useState({});

  // Mock course data
  const mockCourse = {
    id: 1,
    title: 'Complete React Development Bootcamp',
    description: 'Master React from basics to advanced concepts including hooks, context, and testing. This comprehensive course will take you from a complete beginner to a confident React developer.',
    fullDescription: `
      This course is designed to provide you with a complete understanding of React development. 
      You'll start with the basics and gradually progress to advanced topics, building real-world 
      projects along the way.

      What you'll learn:
      • React fundamentals and JSX
      • Components and Props
      • State management with Hooks
      • Context API for global state
      • React Router for navigation
      • Testing React applications
      • Performance optimization
      • Deployment strategies

      Requirements:
      • Basic knowledge of HTML, CSS, and JavaScript
      • A computer with internet connection
      • Eagerness to learn!

      Who this course is for:
      • Beginners who want to learn React
      • Developers looking to enhance their skills
      • Anyone interested in modern web development
    `,
    category: 'development',
    level: 'intermediate',
    price: 299,
    originalPrice: 399,
    duration: '40 hours',
    students: 2847,
    rating: 4.9,
    reviews: 1247,
    instructor: {
      name: 'Sarah Johnson',
      bio: 'Senior React Developer with 8+ years of experience. Former Facebook engineer.',
      avatar: '/api/placeholder/100/100',
      courses: 12,
      students: 45000,
      rating: 4.8
    },
    image: '/api/placeholder/800/400',
    modules: 24,
    lastUpdated: '2024-09-15',
    tags: ['React', 'JavaScript', 'Web Development', 'Frontend'],
    features: [
      'Lifetime Access',
      'Certificate of Completion',
      '30-day Money Back Guarantee',
      'Mobile and TV Access',
      'Downloadable Resources',
      'Direct Instructor Access'
    ],
    whatYouWillLearn: [
      'Build modern React applications from scratch',
      'Master React hooks and functional components',
      'Implement state management with Context API',
      'Create responsive and interactive UIs',
      'Test React applications effectively',
      'Deploy React apps to production',
      'Optimize application performance',
      'Work with React ecosystem and popular libraries'
    ]
  };

  const mockModules = [
    {
      id: 1,
      title: 'Introduction to React',
      description: 'Get started with React fundamentals',
      duration: '2 hours',
      lessons: [
        { id: 1, title: 'What is React?', type: 'video', duration: '15 min', completed: true },
        { id: 2, title: 'Setting up Development Environment', type: 'video', duration: '20 min', completed: true },
        { id: 3, title: 'Your First React Component', type: 'video', duration: '25 min', completed: false },
        { id: 4, title: 'Exercise: Hello World', type: 'exercise', duration: '30 min', completed: false }
      ],
      unlocked: true
    },
    {
      id: 2,
      title: 'JSX and Components',
      description: 'Learn about JSX syntax and component creation',
      duration: '3 hours',
      lessons: [
        { id: 5, title: 'Understanding JSX', type: 'video', duration: '30 min', completed: false },
        { id: 6, title: 'Creating Functional Components', type: 'video', duration: '45 min', completed: false },
        { id: 7, title: 'Props and PropTypes', type: 'video', duration: '35 min', completed: false },
        { id: 8, title: 'Project: Building a Card Component', type: 'project', duration: '60 min', completed: false }
      ],
      unlocked: true
    },
    {
      id: 3,
      title: 'State Management with Hooks',
      description: 'Master React hooks for state management',
      duration: '4 hours',
      lessons: [
        { id: 9, title: 'useState Hook', type: 'video', duration: '40 min', completed: false },
        { id: 10, title: 'useEffect Hook', type: 'video', duration: '50 min', completed: false },
        { id: 11, title: 'Custom Hooks', type: 'video', duration: '45 min', completed: false },
        { id: 12, title: 'Project: Todo Application', type: 'project', duration: '90 min', completed: false }
      ],
      unlocked: getUserRole() === 'student' || getUserRole() === 'developer'
    },
    {
      id: 4,
      title: 'Advanced React Patterns',
      description: 'Learn advanced patterns and best practices',
      duration: '5 hours',
      lessons: [
        { id: 13, title: 'Context API', type: 'video', duration: '60 min', completed: false },
        { id: 14, title: 'Higher-Order Components', type: 'video', duration: '45 min', completed: false },
        { id: 15, title: 'Render Props Pattern', type: 'video', duration: '40 min', completed: false },
        { id: 16, title: 'Final Project: E-commerce App', type: 'project', duration: '120 min', completed: false }
      ],
      unlocked: getUserRole() === 'student' || getUserRole() === 'developer'
    }
  ];

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      setCourse(mockCourse);
      setModules(mockModules);
      
      // Set user progress
      if (isAuthenticated) {
        setUserProgress({
          completedLessons: 2,
          totalLessons: 16,
          currentModule: 1,
          enrollmentDate: '2024-09-01'
        });
      }
      
      setLoading(false);
    }, 1000);
  }, [isAuthenticated]);

  const canAccessCourse = () => {
    if (!isAuthenticated) return false;
    const role = getUserRole();
    return ['student', 'social_media_manager', 'developer'].includes(role);
  };

  const canWatchVideos = () => {
    if (!isAuthenticated) return false;
    const role = getUserRole();
    return ['student', 'developer'].includes(role);
  };

  const getAccessMessage = () => {
    if (!isAuthenticated) return 'Please log in to access course content';
    const role = getUserRole();
    if (role === 'social_media_manager') return 'You can view course structure but cannot access video content';
    if (role === 'authenticated') return 'Upgrade to Student plan to access course content';
    return '';
  };

  const getLessonIcon = (type) => {
    switch (type) {
      case 'video': return Video;
      case 'exercise': return Code;
      case 'project': return FileText;
      default: return BookOpen;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="flex items-center space-x-2">
                <GraduationCap className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold gradient-text">CPS Academy</span>
              </Link>
            </div>
          </div>
        </header>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-300 rounded w-3/4"></div>
            <div className="h-64 bg-gray-300 rounded"></div>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <div className="h-4 bg-gray-300 rounded w-full"></div>
                <div className="h-4 bg-gray-300 rounded w-full"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              </div>
              <div className="h-96 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Course not found</h3>
          <Link href="/courses" className="text-blue-600 hover:text-blue-700">
            Back to courses
          </Link>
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
              <Link href="/courses" className="text-gray-600 hover:text-gray-900">Courses</Link>
              {isAuthenticated && (
                <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">Dashboard</Link>
              )}
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link href="/courses" className="hover:text-gray-900">Courses</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">{course.title}</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Course Header */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div className="flex items-center space-x-4 mb-4">
                <Link
                  href="/courses"
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Courses</span>
                </Link>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${course.level === 'beginner' ? 'bg-green-100 text-green-800' : course.level === 'intermediate' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                  {course.level}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {course.title}
              </h1>

              <p className="text-lg text-gray-600 mb-6">
                {course.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="font-medium">{course.rating}</span>
                  <span>({course.reviews} reviews)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{course.students.toLocaleString()} students</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <BookOpen className="h-4 w-4" />
                  <span>{course.modules} modules</span>
                </div>
              </div>

              {/* Access Status */}
              {isAuthenticated && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <span className="text-blue-800 font-medium">
                      Logged in as {getUserRole()}
                    </span>
                  </div>
                  {!canWatchVideos() && (
                    <p className="text-blue-700 text-sm mt-1">
                      {getAccessMessage()}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Course Modules */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Content</h2>
              
              {!canAccessCourse() && (
                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Lock className="h-5 w-5 text-yellow-600" />
                    <span className="text-yellow-800 font-medium">
                      {getAccessMessage()}
                    </span>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {modules.map((module, index) => (
                  <ModuleAccordion 
                    key={module.id}
                    module={module}
                    index={index}
                    canAccess={canAccessCourse()}
                    canWatchVideos={canWatchVideos()}
                    userProgress={userProgress}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Enrollment Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 sticky top-8">
              {/* Course Image */}
              <div className="relative h-40 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg mb-6">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                    <BookOpen className="h-8 w-8 text-white" />
                  </div>
                </div>
              </div>

              {/* Pricing */}
              <div className="text-center mb-6">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <span className="text-3xl font-bold text-gray-900">${course.price}</span>
                  {course.originalPrice > course.price && (
                    <span className="text-lg text-gray-500 line-through">${course.originalPrice}</span>
                  )}
                </div>
                {course.originalPrice > course.price && (
                  <span className="text-green-600 font-medium">
                    Save ${course.originalPrice - course.price}
                  </span>
                )}
              </div>

              {/* Enroll Button */}
              {canAccessCourse() ? (
                <button className="w-full btn-primary mb-4">
                  {userProgress.enrollmentDate ? 'Continue Learning' : 'Start Course'}
                </button>
              ) : (
                <div className="space-y-3">
                  {!isAuthenticated ? (
                    <Link href="/auth/login" className="w-full btn-primary block text-center">
                      Login to Enroll
                    </Link>
                  ) : (
                    <button className="w-full btn-primary" disabled>
                      Upgrade to Access
                    </button>
                  )}
                </div>
              )}

              {/* Course Features */}
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">This course includes:</h3>
                {course.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructor Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-gray-900 mb-4">Your Instructor</h3>
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg font-bold">
                    {course.instructor.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{course.instructor.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{course.instructor.bio}</p>
                  <div className="space-y-1 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3 text-yellow-400 fill-current" />
                      <span>{course.instructor.rating} Instructor Rating</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-3 w-3" />
                      <span>{course.instructor.students.toLocaleString()} Students</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <BookOpen className="h-3 w-3" />
                      <span>{course.instructor.courses} Courses</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ModuleAccordion({ module, index, canAccess, canWatchVideos, userProgress }) {
  const [isOpen, setIsOpen] = useState(index === 0);

  const completedLessons = module.lessons.filter(lesson => lesson.completed).length;
  const progressPercentage = (completedLessons / module.lessons.length) * 100;

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 bg-gray-50 text-left hover:bg-gray-100 transition-colors duration-200"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-500">
              Module {index + 1}
            </span>
            <div>
              <h3 className="font-semibold text-gray-900">{module.title}</h3>
              <p className="text-sm text-gray-600">{module.description}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {!module.unlocked && (
              <Lock className="h-4 w-4 text-gray-400" />
            )}
            <div className="text-right">
              <div className="text-sm text-gray-600">{module.duration}</div>
              <div className="text-xs text-gray-500">
                {completedLessons}/{module.lessons.length} lessons
              </div>
            </div>
            <ChevronRight className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`} />
          </div>
        </div>
        
        {/* Progress Bar */}
        {progressPercentage > 0 && (
          <div className="mt-3">
            <div className="bg-gray-200 rounded-full h-1">
              <div 
                className="bg-green-500 h-1 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        )}
      </button>

      {isOpen && (
        <div className="border-t border-gray-200">
          {module.lessons.map((lesson) => {
            const LessonIcon = getLessonIcon(lesson.type);
            const canAccessLesson = canAccess && module.unlocked;
            const canPlayVideo = canWatchVideos && lesson.type === 'video';

            return (
              <div
                key={lesson.id}
                className={`px-6 py-3 border-b border-gray-100 last:border-b-0 ${
                  canAccessLesson ? 'hover:bg-gray-50' : 'opacity-60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      lesson.completed 
                        ? 'bg-green-100' 
                        : canAccessLesson 
                          ? lesson.type === 'video' && !canPlayVideo
                            ? 'bg-yellow-100'
                            : 'bg-blue-100' 
                          : 'bg-gray-100'
                    }`}>
                      {lesson.completed ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : canAccessLesson ? (
                        lesson.type === 'video' && !canPlayVideo ? (
                          <Lock className="h-4 w-4 text-yellow-600" />
                        ) : (
                          <LessonIcon className="h-4 w-4 text-blue-600" />
                        )
                      ) : (
                        <Lock className="h-4 w-4 text-gray-400" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{lesson.title}</h4>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <span className="capitalize">{lesson.type}</span>
                        <span>•</span>
                        <span>{lesson.duration}</span>
                      </div>
                    </div>
                  </div>
                  
                  {canAccessLesson && (
                    <button 
                      className={`text-sm font-medium ${
                        lesson.type === 'video' && !canPlayVideo
                          ? 'text-yellow-600'
                          : 'text-blue-600 hover:text-blue-700'
                      }`}
                      disabled={lesson.type === 'video' && !canPlayVideo}
                    >
                      {lesson.completed ? 'Review' : 
                       lesson.type === 'video' && !canPlayVideo ? 'Preview' : 'Start'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}