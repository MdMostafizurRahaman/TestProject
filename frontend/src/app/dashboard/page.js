'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { BookOpen, Users, Award, TrendingUp, Clock, Play, Star, ChevronRight } from 'lucide-react';

export default function DashboardPage() {
  const { user, isAuthenticated, loading, getUserRole } = useAuth();
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [loading, isAuthenticated, router]);

  useEffect(() => {
    if (user) {
      // Mock dashboard data based on user role
      const role = getUserRole();
      setDashboardData(getMockDashboardData(role));
    }
  }, [user, getUserRole]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  const role = getUserRole();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                {role}
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Welcome, {user.username}!</span>
              <button
                onClick={() => router.push('/')}
                className="text-gray-500 hover:text-gray-700"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Role-specific content */}
        {role === 'student' && <StudentDashboard data={dashboardData} />}
        {role === 'social_media_manager' && <SocialMediaManagerDashboard data={dashboardData} />}
        {role === 'developer' && <DeveloperDashboard data={dashboardData} />}
        {(role === 'authenticated' || role === 'guest') && <NormalUserDashboard data={dashboardData} />}
      </div>
    </div>
  );
}

// Student Dashboard Component
function StudentDashboard({ data }) {
  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Enrolled Courses"
          value={data?.enrolledCourses || 0}
          icon={BookOpen}
          color="blue"
        />
        <StatCard
          title="Completed Modules"
          value={data?.completedModules || 0}
          icon={Award}
          color="green"
        />
        <StatCard
          title="Study Hours"
          value={data?.studyHours || 0}
          icon={Clock}
          color="purple"
        />
        <StatCard
          title="Certificates"
          value={data?.certificates || 0}
          icon={Star}
          color="yellow"
        />
      </div>

      {/* Current Courses */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Continue Learning</h2>
        <div className="space-y-4">
          {data?.currentCourses?.map((course, index) => (
            <CourseProgressCard key={index} course={course} />
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
        <div className="space-y-3">
          {data?.recentActivity?.map((activity, index) => (
            <ActivityItem key={index} activity={activity} />
          ))}
        </div>
      </div>
    </div>
  );
}

// Social Media Manager Dashboard Component
function SocialMediaManagerDashboard({ data }) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Content Views"
          value={data?.contentViews || 0}
          icon={TrendingUp}
          color="blue"
        />
        <StatCard
          title="Campaigns Active"
          value={data?.activeCampaigns || 0}
          icon={BookOpen}
          color="green"
        />
        <StatCard
          title="Engagement Rate"
          value={data?.engagementRate || '0%'}
          icon={Users}
          color="purple"
        />
        <StatCard
          title="Posts Published"
          value={data?.postsPublished || 0}
          icon={Award}
          color="yellow"
        />
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Marketing Analytics</h2>
        <p className="text-gray-600">View course performance, student engagement, and content metrics.</p>
      </div>
    </div>
  );
}

// Developer Dashboard Component
function DeveloperDashboard({ data }) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="API Calls"
          value={data?.apiCalls || 0}
          icon={TrendingUp}
          color="blue"
        />
        <StatCard
          title="System Status"
          value="Healthy"
          icon={Award}
          color="green"
        />
        <StatCard
          title="Users Online"
          value={data?.usersOnline || 0}
          icon={Users}
          color="purple"
        />
        <StatCard
          title="Platform Uptime"
          value="99.9%"
          icon={Clock}
          color="yellow"
        />
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Developer Tools</h2>
        <p className="text-gray-600">Access API documentation, system logs, and development resources.</p>
      </div>
    </div>
  );
}

// Normal User Dashboard Component
function NormalUserDashboard({ data }) {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to CPS Academy!</h2>
        <p className="text-gray-600 mb-6">
          Explore our courses and upgrade your account to access premium features.
        </p>
        <button className="btn-primary">
          Browse Courses
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Available Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FeatureCard
            title="Free Courses"
            description="Access our collection of free introductory courses"
            available={true}
          />
          <FeatureCard
            title="Community Access"
            description="Join discussions and connect with other learners"
            available={true}
          />
          <FeatureCard
            title="Premium Courses"
            description="Unlock advanced courses with certification"
            available={false}
          />
          <FeatureCard
            title="Personal Mentoring"
            description="Get one-on-one guidance from experts"
            available={false}
          />
        </div>
      </div>
    </div>
  );
}

// Utility Components
function StatCard({ title, value, icon: Icon, color }) {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    yellow: 'from-yellow-500 to-yellow-600'
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`w-12 h-12 bg-gradient-to-br ${colorClasses[color]} rounded-xl flex items-center justify-center`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
}

function CourseProgressCard({ course }) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900">{course.title}</h3>
        <span className="text-sm text-gray-500">{course.progress}% complete</span>
      </div>
      <div className="bg-gray-200 rounded-full h-2 mb-3">
        <div 
          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
          style={{ width: `${course.progress}%` }}
        ></div>
      </div>
      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>{course.completedModules} of {course.totalModules} modules</span>
        <button className="flex items-center text-blue-600 hover:text-blue-700">
          Continue <ChevronRight className="h-4 w-4 ml-1" />
        </button>
      </div>
    </div>
  );
}

function ActivityItem({ activity }) {
  return (
    <div className="flex items-center space-x-3 py-2">
      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
        <Play className="h-4 w-4 text-blue-600" />
      </div>
      <div className="flex-1">
        <p className="text-sm text-gray-900">{activity.title}</p>
        <p className="text-xs text-gray-500">{activity.time}</p>
      </div>
    </div>
  );
}

function FeatureCard({ title, description, available }) {
  return (
    <div className={`p-4 rounded-lg border ${available ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'}`}>
      <div className="flex items-center space-x-2 mb-2">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        {available ? (
          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Available</span>
        ) : (
          <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">Premium</span>
        )}
      </div>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

// Mock data generator
function getMockDashboardData(role) {
  const baseData = {
    student: {
      enrolledCourses: 3,
      completedModules: 24,
      studyHours: 45,
      certificates: 2,
      currentCourses: [
        {
          title: 'React Development Masterclass',
          progress: 75,
          completedModules: 18,
          totalModules: 24
        },
        {
          title: 'JavaScript Fundamentals',
          progress: 100,
          completedModules: 12,
          totalModules: 12
        },
        {
          title: 'Node.js Backend Development',
          progress: 35,
          completedModules: 7,
          totalModules: 20
        }
      ],
      recentActivity: [
        { title: 'Completed "React Hooks" module', time: '2 hours ago' },
        { title: 'Started "State Management" module', time: '1 day ago' },
        { title: 'Earned JavaScript Certificate', time: '3 days ago' }
      ]
    },
    social_media_manager: {
      contentViews: '12.5K',
      activeCampaigns: 5,
      engagementRate: '8.2%',
      postsPublished: 24
    },
    developer: {
      apiCalls: '1.2M',
      usersOnline: 847
    },
    authenticated: {},
    guest: {}
  };

  return baseData[role] || baseData.authenticated;
}