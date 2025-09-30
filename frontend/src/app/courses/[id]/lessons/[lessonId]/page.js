'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2,
  Settings,
  Maximize,
  CheckCircle,
  Clock,
  BookOpen,
  Download,
  MessageCircle,
  ThumbsUp,
  Share2,
  GraduationCap
} from 'lucide-react';

export default function LessonPage({ params }) {
  const router = useRouter();
  const { user, isAuthenticated, getUserRole } = useAuth();
  const [lesson, setLesson] = useState(null);
  const [course, setCourse] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState('');

  // Mock lesson data
  const mockLesson = {
    id: 1,
    title: 'What is React?',
    description: 'Introduction to React framework and its core concepts',
    type: 'video',
    duration: '15 min',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    transcript: `
      Welcome to this comprehensive introduction to React!
      
      React is a JavaScript library for building user interfaces, particularly web applications. 
      It was developed by Facebook and is now maintained by Facebook and the community.
      
      Key concepts we'll cover:
      - What makes React special
      - Component-based architecture
      - Virtual DOM
      - JSX syntax
      - Why React is popular
      
      Let's start by understanding what problems React solves...
    `,
    resources: [
      { name: 'React Official Documentation', url: 'https://react.dev', type: 'link' },
      { name: 'Lesson Slides', url: '/downloads/lesson-1-slides.pdf', type: 'pdf' },
      { name: 'Starter Code', url: '/downloads/lesson-1-starter.zip', type: 'zip' }
    ],
    nextLesson: {
      id: 2,
      title: 'Setting up Development Environment',
      duration: '20 min'
    },
    previousLesson: null
  };

  const mockCourse = {
    id: 1,
    title: 'Complete React Development Bootcamp',
    instructor: 'Sarah Johnson'
  };

  useEffect(() => {
    // Check access permissions
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }

    const role = getUserRole();
    if (!['student', 'developer'].includes(role)) {
      router.push('/courses/1');
      return;
    }

    // Simulate API call
    setTimeout(() => {
      setLesson(mockLesson);
      setCourse(mockCourse);
      setLoading(false);
    }, 1000);
  }, [isAuthenticated, router]);

  const canAccessVideo = () => {
    if (!isAuthenticated) return false;
    const role = getUserRole();
    return ['student', 'developer'].includes(role);
  };

  const markAsCompleted = () => {
    // TODO: API call to mark lesson as completed
    console.log('Lesson marked as completed');
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900">
        <div className="animate-pulse">
          <div className="h-96 bg-gray-800"></div>
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <div className="h-6 bg-gray-700 rounded w-3/4"></div>
                <div className="h-4 bg-gray-700 rounded w-1/2"></div>
                <div className="h-32 bg-gray-700 rounded"></div>
              </div>
              <div className="h-64 bg-gray-700 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!lesson || !canAccessVideo()) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center text-white">
          <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Access Denied</h3>
          <p className="text-gray-400 mb-4">You don't have permission to view this content</p>
          <Link href="/courses" className="text-blue-400 hover:text-blue-300">
            Back to courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Video Player */}
      <div className="relative bg-black">
        <div className="aspect-video max-h-96 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
          {/* Mock Video Player */}
          <div className="text-center text-white">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mb-4 mx-auto cursor-pointer hover:bg-blue-700 transition-colors"
                 onClick={togglePlayPause}>
              {isPlaying ? (
                <Pause className="h-8 w-8" />
              ) : (
                <Play className="h-8 w-8 ml-1" />
              )}
            </div>
            <p className="text-gray-300">
              {isPlaying ? 'Video Playing...' : 'Click to play video'}
            </p>
            <div className="mt-4 text-sm text-gray-400">
              Note: This is a demo player. In production, integrate with a video service like Vimeo or Wistia.
            </div>
          </div>
        </div>

        {/* Video Controls */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center space-x-4">
              <button onClick={togglePlayPause} className="hover:text-blue-400">
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </button>
              <button className="hover:text-blue-400">
                <SkipBack className="h-5 w-5" />
              </button>
              <button className="hover:text-blue-400">
                <SkipForward className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-2">
                <Volume2 className="h-4 w-4" />
                <div className="w-16 h-1 bg-gray-600 rounded">
                  <div className="w-12 h-1 bg-white rounded"></div>
                </div>
              </div>
              <span className="text-sm">2:30 / 15:00</span>
            </div>
            <div className="flex items-center space-x-2">
              <button className="hover:text-blue-400">
                <Settings className="h-5 w-5" />
              </button>
              <button className="hover:text-blue-400">
                <Maximize className="h-5 w-5" />
              </button>
            </div>
          </div>
          {/* Progress Bar */}
          <div className="mt-2">
            <div className="w-full h-1 bg-gray-600 rounded cursor-pointer">
              <div className="w-1/6 h-1 bg-blue-500 rounded"></div>
            </div>
          </div>
        </div>

        {/* Top Navigation */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/60 to-transparent p-4">
          <div className="flex items-center justify-between text-white">
            <Link 
              href="/courses/1"
              className="flex items-center space-x-2 hover:text-blue-400 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Course</span>
            </Link>
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-6 w-6" />
              <span className="font-bold">CPS Academy</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Lesson Header */}
            <div className="bg-gray-800 rounded-2xl p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    {lesson.title}
                  </h1>
                  <p className="text-gray-300 mb-4">{lesson.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{lesson.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <BookOpen className="h-4 w-4" />
                      <span>{course.title}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={markAsCompleted}
                  className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>Mark Complete</span>
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-2 text-gray-300 hover:text-white">
                  <ThumbsUp className="h-4 w-4" />
                  <span>Like</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-300 hover:text-white">
                  <Share2 className="h-4 w-4" />
                  <span>Share</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-300 hover:text-white">
                  <MessageCircle className="h-4 w-4" />
                  <span>Discuss</span>
                </button>
              </div>
            </div>

            {/* Lesson Content Tabs */}
            <div className="bg-gray-800 rounded-2xl overflow-hidden">
              <div className="border-b border-gray-700">
                <nav className="flex space-x-8 px-6">
                  <button className="py-4 text-blue-400 border-b-2 border-blue-400 font-medium">
                    Overview
                  </button>
                  <button className="py-4 text-gray-400 hover:text-white">
                    Transcript
                  </button>
                  <button className="py-4 text-gray-400 hover:text-white">
                    Resources
                  </button>
                  <button className="py-4 text-gray-400 hover:text-white">
                    Q&A
                  </button>
                </nav>
              </div>

              <div className="p-6">
                {/* Overview Tab */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">About this lesson</h3>
                    <p className="text-gray-300 leading-relaxed">
                      {lesson.description}. In this lesson, you'll learn the fundamentals of React 
                      and understand why it has become one of the most popular JavaScript libraries 
                      for building user interfaces.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Learning Objectives</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-start space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Understand what React is and its core purpose</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Learn about component-based architecture</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Discover the benefits of using React</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Get familiar with React ecosystem</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Resources</h3>
                    <div className="space-y-3">
                      {lesson.resources.map((resource, index) => (
                        <a
                          key={index}
                          href={resource.url}
                          className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Download className="h-4 w-4 text-blue-400" />
                          <span className="text-white font-medium">{resource.name}</span>
                          <span className="text-gray-400 text-sm uppercase">{resource.type}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-8">
              <div>
                {lesson.previousLesson ? (
                  <Link 
                    href={`/courses/1/lessons/${lesson.previousLesson.id}`}
                    className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Previous Lesson</span>
                  </Link>
                ) : (
                  <div></div>
                )}
              </div>
              <div>
                {lesson.nextLesson && (
                  <Link 
                    href={`/courses/1/lessons/${lesson.nextLesson.id}`}
                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
                  >
                    <span>Next: {lesson.nextLesson.title}</span>
                    <ArrowLeft className="h-4 w-4 rotate-180" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Notes */}
            <div className="bg-gray-800 rounded-2xl p-6 mb-6">
              <h3 className="text-lg font-semibold text-white mb-4">My Notes</h3>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Take notes while watching..."
                className="w-full h-32 bg-gray-700 text-white placeholder-gray-400 rounded-lg p-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors">
                Save Notes
              </button>
            </div>

            {/* Progress */}
            <div className="bg-gray-800 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Course Progress</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Completion</span>
                  <span className="text-white font-medium">12%</span>
                </div>
                <div className="bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '12%' }}></div>
                </div>
                <div className="text-sm text-gray-400">
                  2 of 16 lessons completed
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}