# CPS Academy - Course Management Platform

A comprehensive web application for course management with role-based access control, built with Next.js and Strapi.

## 🚀 Features

- **Responsive Landing Page**: Professional, clean design optimized for mobile, tablet, and desktop
- **Role-based Authentication**: Secure authentication with multiple user roles
  - Normal User
  - Student
  - Social Media Manager
  - Developer
- **Course Management**: Dynamic course and module display based on user roles
- **Class Records**: Video content access for students
- **Modern UI/UX**: Built with Tailwind CSS for beautiful, responsive design

## 🛠️ Tech Stack

**Frontend:**
- Next.js 14 (App Router)
- Tailwind CSS
- Lucide React (Icons)
- Axios (API calls)
- React Hot Toast (Notifications)

**Backend:**
- Strapi CMS
- SQLite (Development)
- JWT Authentication

## 📁 Project Structure

```
CPS/
├── frontend/          # Next.js application
├── backend/           # Strapi CMS
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/MdMostafizurRahaman/TestProject.git
cd TestProject
```

### 2. Setup Backend (Strapi)
```bash
cd backend
npm install
npm run develop
```

Visit `http://localhost:1337/admin` to setup your admin account and configure content types.

### 3. Setup Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000` to view the application.

## 🌐 Deployment

- **Frontend**: Deployed on Vercel
- **Backend**: Deployed on Railway

## 🎯 User Roles & Permissions

| Role | Landing Page | Authentication | Course List | Module Details | Class Records |
|------|-------------|---------------|-------------|----------------|---------------|
| Normal User | ✅ | ✅ | ❌ | ❌ | ❌ |
| Student | ✅ | ✅ | ✅ | ✅ | ✅ |
| Social Media Manager | ✅ | ✅ | ✅ | ✅ | ❌ |
| Developer | ✅ | ✅ | ✅ | ✅ | ✅ |

## 🚀 Development Workflow

This project follows best practices with:
- Small, meaningful commits
- Clean, maintainable code
- Responsive design principles
- Modern JavaScript/React patterns

## 📞 Contact

For any questions or support, please reach out to the development team.

---

Built with ❤️ for CPS Academy