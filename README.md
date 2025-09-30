# CPS Academy - Complete E-Learning Platform

![CPS Academy](https://img.shields.io/badge/CPS%20Academy-E--Learning%20Platform-blue?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black?style=flat-square&logo=next.js)
![Strapi](https://img.shields.io/badge/Strapi-5.24.2-blueviolet?style=flat-square&logo=strapi)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## 🚀 Overview

CPS Academy is a modern, responsive e-learning platform built with cutting-edge technologies. This project demonstrates a complete full-stack application with role-based authentication, course management, video content delivery, and a professional admin panel.

### ✨ Key Features

- **🎨 Modern UI/UX**: Beautiful, responsive design with Tailwind CSS
- **🔐 Role-Based Authentication**: JWT authentication with multiple user roles
- **📚 Course Management**: Complete course catalog with search, filtering, and sorting
- **🎥 Video Learning**: Dedicated video lesson pages with progress tracking
- **👨‍💼 Multi-Role System**: Student, Developer, Social Media Manager, and regular user roles
- **📱 Responsive Design**: Mobile-first approach, works on all devices
- **⚡ Performance Optimized**: Fast loading with Next.js 15 and Turbopack
- **🛡️ Secure Backend**: Strapi CMS with proper security configurations

## 🏗️ Tech Stack

### Frontend
- **Framework**: Next.js 15.5.4 with App Router
- **Styling**: Tailwind CSS 3.4
- **UI Components**: Custom components with Lucide React icons
- **State Management**: React Context API
- **HTTP Client**: Axios with interceptors
- **Authentication**: JWT tokens with js-cookie

### Backend
- **CMS**: Strapi v5.24.2
- **Database**: SQLite (development) / PostgreSQL (production)
- **Authentication**: Strapi built-in JWT authentication
- **API**: RESTful API with custom controllers
- **File Upload**: Strapi media library

### Development Tools
- **Build Tool**: Turbopack (Next.js)
- **Linting**: ESLint
- **Git**: Version control with meaningful commits
- **Environment**: Node.js 20.x

## 🔧 Quick Start

### Prerequisites
- Node.js 20.x or higher
- npm or yarn
- Git

### Installation

1. **Clone the repository**
```bash
git clone <your-repository-url>
cd CPS
```

2. **Backend Setup (Strapi)**
```bash
cd backend
npm install
cp .env.example .env
npm run develop
```

3. **Frontend Setup (Next.js)**
```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

4. **Access the Application**
- Frontend: http://localhost:3000
- Backend Admin: http://localhost:1337/admin

## 👥 User Roles & Demo Accounts

The platform supports multiple user roles with different access levels:

### 🎓 Student (`student@test.com` / `password`)
- Full access to enrolled courses
- Can watch videos and access all materials
- Progress tracking and note-taking
- Course completion certificates

### 💻 Developer (`dev@test.com` / `password`)
- Same as Student access
- Additional development-focused content
- Code examples and technical resources

### 📱 Social Media Manager (`social@test.com` / `password`)
- Course structure and content overview
- Cannot access video content (preview only)
- Marketing and promotional content access

### 👤 Regular User (`user@test.com` / `password`)
- Basic course catalog access
- Limited content preview
- Can upgrade to Student for full access

## 🌟 Feature Highlights

### 🎯 Role-Based Content Access
```javascript
// Example: Role-based content rendering
const canWatchVideos = () => {
  const role = getUserRole();
  return ['student', 'developer'].includes(role);
};
```

### 🔍 Advanced Course Search
- Real-time search across course titles, descriptions, and tags
- Multi-filter system (category, level, price range)
- Sorting options (popularity, rating, price, date)

### 📱 Responsive Design
- Mobile-first approach
- Optimized for tablets and desktops
- Touch-friendly interface
- Progressive Web App ready

### 🎥 Video Learning Experience
- Custom video player interface
- Progress tracking
- Note-taking functionality
- Resource downloads
- Next/previous lesson navigation

## 🏢 Project Structure

```
CPS/
├── frontend/                    # Next.js Frontend
│   ├── src/
│   │   ├── app/                # App Router Pages
│   │   │   ├── (auth)/         # Authentication pages
│   │   │   ├── courses/        # Course-related pages
│   │   │   ├── dashboard/      # User dashboard
│   │   │   └── page.js         # Landing page
│   │   ├── components/         # Reusable UI Components
│   │   │   ├── ui/             # Base UI components
│   │   │   └── layout/         # Layout components
│   │   ├── contexts/           # React Contexts
│   │   ├── lib/               # Utilities & API
│   │   └── styles/            # Global styles
│   ├── public/                # Static assets
│   └── package.json
├── backend/                   # Strapi Backend
│   ├── src/
│   │   ├── api/              # Content Types & Controllers
│   │   │   ├── course/       # Course management
│   │   │   ├── module/       # Course modules
│   │   │   ├── lesson/       # Individual lessons
│   │   │   └── instructor/   # Instructor profiles
│   │   └── admin/            # Admin customizations
│   ├── config/               # Strapi configuration
│   └── package.json
├── DEPLOYMENT.md             # Deployment guide
└── README.md                # This file
```

## 🚀 Deployment

### Production Deployment
The application is designed for deployment on:
- **Frontend**: Vercel (recommended) or Netlify
- **Backend**: Railway (recommended) or Heroku
- **Database**: PostgreSQL for production

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Environment Variables

**Frontend (.env.local)**
```env
NEXT_PUBLIC_API_URL=http://localhost:1337/api
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

**Backend (.env)**
```env
HOST=0.0.0.0
PORT=1337
APP_KEYS=your-secure-app-keys
JWT_SECRET=your-secure-jwt-secret
ADMIN_JWT_SECRET=your-secure-admin-jwt
DATABASE_CLIENT=sqlite
```

## 🧪 Testing

### Manual Testing
1. Test user registration and login
2. Verify role-based access controls
3. Test course browsing and filtering
4. Verify video lesson access
5. Test responsive design on different devices

### Test User Accounts
Use the demo accounts listed in the User Roles section for testing different permission levels.

## 📊 Performance Features

- **Server-Side Rendering**: Next.js SSR for fast initial loads
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting
- **Caching**: API response caching with fallback mechanisms
- **Bundle Analysis**: Optimized bundle sizes

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Protected Routes**: Client and server-side route protection
- **Input Validation**: Comprehensive input validation
- **CORS Configuration**: Proper CORS setup for API security
- **Environment Variables**: Sensitive data protection

## 🛠️ Development Commands

### Backend (Strapi)
```bash
npm run develop    # Development server with auto-reload
npm run start      # Production server
npm run build      # Build for production
npm run strapi     # Strapi CLI commands
```

### Frontend (Next.js)
```bash
npm run dev        # Development server with hot reload
npm run build      # Production build
npm run start      # Start production server
npm run lint       # Run ESLint
```

## � Future Enhancements

### Phase 1 - Core Features
- [ ] Payment integration (Stripe/PayPal)
- [ ] Video hosting (Vimeo/Wistia integration)
- [ ] Certificate generation
- [ ] Advanced progress analytics

### Phase 2 - Enhanced Experience
- [ ] Discussion forums
- [ ] Live session integration
- [ ] Mobile application (React Native)
- [ ] Email notification system

### Phase 3 - Advanced Features
- [ ] AI-powered course recommendations
- [ ] Advanced search with Elasticsearch
- [ ] Multi-language support
- [ ] Advanced reporting dashboard

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**CPS Academy Development Team**

- Frontend Development: Next.js with modern React patterns
- Backend Development: Strapi CMS with custom configurations
- UI/UX Design: Modern, responsive design principles
- DevOps: Deployment-ready configuration

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Strapi team for the powerful CMS
- Tailwind CSS for the utility-first styling
- Lucide React for beautiful icons
- Vercel for hosting platform
- Railway for backend deployment

---

## 📞 Support

For support, questions, or contributions, please open an issue in this repository or contact the development team.

**Built with ❤️ for modern e-learning experiences**