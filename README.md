# FealtyX - Bug/Task Tracker Application

A comprehensive bug and task tracking system built with Next.js, featuring role-based authentication, real-time task management, time tracking, and analytics visualization.

## � CRITICAL FIXES APPLIED

### ✅ Vercel Authentication Loop - FIXED
- **Issue:** Dashboard redirected to login immediately after successful login on Vercel
- **Cause:** Zustand persist hydration race condition in serverless environment
- **Fix:** Added `_hasHydrated` tracking with loading states
- **Details:** See `VERCEL_FIX.md`

### ✅ Modal Not Opening - FIXED
- **Issue:** Create Task, Edit Task, and Log Time buttons did nothing
- **Cause:** Modals rendered inside DOM tree, hidden by z-index/overflow issues
- **Fix:** Implemented React Portals with z-index 9999
- **Details:** See `MODAL_FIX_GUIDE.md`

### 🔧 Quick Fix After Deployment
After deploying or on first visit, clear cache:
```javascript
// In browser console (F12)
localStorage.clear(); location.reload();
```
Or click the "Clear Cache & Reload" button on the login page.

---

## �🚀 Features

### Authentication & Authorization
- **Role-based Access Control**: Developer and Manager roles
- **Mock Authentication**: Simple login system with hardcoded credentials
- **Auto-redirect**: Automatic routing based on authentication status
- **Hydration-Safe**: Prevents redirect loops on serverless deployments

### Dashboard
- **Role-specific Views**: 
  - Developers see their assigned tasks
  - Managers see all team tasks
- **Real-time Statistics**: Track open, in-progress, pending approval, and closed tasks
- **Analytics Chart**: 7-day trend visualization of task activity using Recharts
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS

### Task Management
- **CRUD Operations**: Create, Read, Update, and Delete tasks
- **Portal-Based Modals**: Always-visible modals using React createPortal
- **Comprehensive Task Fields**:
  - Title and Description
  - Priority Levels (Critical, High, Medium, Low)
  - Status Tracking (Open, In Progress, Pending Approval, Closed)
  - Assignee Selection
  - Due Dates
  - Tags for categorization
- **Advanced Filtering & Sorting**:
  - Filter by status and priority
  - Sort by date, priority, or due date
- **Status Workflow**:
  - Developers can close tasks (moves to Pending Approval)
  - Managers can approve or reopen tasks
  - Clear status indicators with color coding

### Time Tracking
- **Log Work Time**: Developers can log time spent on tasks
- **Time Entry Details**: Track duration and description of work
- **Total Time Display**: See cumulative time spent on each task
- **Manager Visibility**: Managers can view time logs for all developers

### UI/UX Design
- **Clean Interface**: Modern, intuitive design with Tailwind CSS
- **Color-coded Status**: Visual indicators for priority and status
- **Responsive Layout**: Works seamlessly on desktop and mobile devices
- **Interactive Modals**: Smooth user experience for creating/editing tasks
- **Real-time Updates**: Instant UI updates using Zustand state management

## 🛠️ Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: JavaScript (ES6+)
- **Styling**: Tailwind CSS
- **State Management**: Zustand with persistence
- **Charts**: Recharts
- **Icons & UI**: Custom components with Tailwind

## 📦 Installation & Setup

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager

### Steps to Run Locally

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd FealtyX-frontned
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

5. **Login with demo credentials**
   - **Developer Account 1**:
     - Email: `rajesh.kumar@fealtyx.com`
     - Password: `developer123`
   
   - **Manager Account**:
     - Email: `priya.sharma@fealtyx.com`
     - Password: `manager123`
   
   - **Developer Account 2**:
     - Email: `vikram.singh@fealtyx.com`
     - Password: `developer123`

## 🎯 Usage Guide

### As a Developer

1. **Login** with developer credentials
2. **View Dashboard** - See your assigned tasks and statistics
3. **Create Task** - Click "Create Task" button to add new tasks
4. **Edit Task** - Click "Edit" on any task to modify details
5. **Log Time** - Click "Log Time" to record work duration
6. **Close Task** - Click "Close Task" when work is complete (sends to manager for approval)
7. **Delete Task** - Remove tasks that are no longer needed

### As a Manager

1. **Login** with manager credentials
2. **View All Tasks** - See complete overview of team tasks
3. **Monitor Analytics** - Track team productivity trends
4. **Approve Tasks** - Review and approve tasks in "Pending Approval" status
5. **Reopen Tasks** - Send tasks back to developers if needed
6. **View Time Logs** - Monitor time spent by all developers

## 📁 Project Structure

\`\`\`
FealtyX-frontned/
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   └── page.js          # Dashboard page
│   │   ├── login/
│   │   │   └── page.js          # Login page
│   │   ├── layout.js            # Root layout
│   │   ├── page.js              # Home page (redirects to login)
│   │   └── globals.css          # Global styles
│   ├── components/
│   │   ├── AnalyticsChart.js    # Task activity trend chart
│   │   ├── Header.js            # App header with user info
│   │   ├── TaskList.js          # Task list with actions
│   │   ├── TaskModal.js         # Create/Edit task modal
│   │   └── TimeTracker.js       # Time logging modal
│   └── store/
│       └── useStore.js          # Zustand state management
├── .github/
│   └── copilot-instructions.md  # Project setup instructions
├── next.config.js               # Next.js configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
├── package.json                 # Project dependencies
└── README.md                    # This file
\`\`\`

## 🎨 Key Features Implemented

### 1. Authentication System ✅
- Mock authentication with hardcoded users
- Role-based access (Developer/Manager)
- Protected routes with automatic redirects

### 2. Task Management ✅
- Full CRUD operations
- Priority and status management
- Advanced filtering and sorting
- Tag-based categorization

### 3. Workflow Management ✅
- Developer can close tasks → Pending Approval
- Manager can approve → Closed
- Manager can reopen → Back to In Progress

### 4. Time Tracking ✅
- Log time with duration and description
- View total time per task
- Manager visibility of all time entries

### 5. Analytics Dashboard ✅
- 7-day trend line chart
- Task activity visualization
- Real-time statistics

### 6. Responsive Design ✅
- Mobile-friendly layout
- Adaptive components
- Touch-friendly interactions

## 💡 Assumptions & Design Decisions

1. **Authentication**: Used mock authentication for simplicity; in production, implement JWT or OAuth
2. **Data Persistence**: Used Zustand with localStorage for data persistence; in production, use a backend API
3. **User Roles**: Simplified to two roles (Developer/Manager); can be extended for more granular permissions
4. **Time Tracking**: Time is logged in minutes for precision; displayed in hours and minutes
5. **Task Status**: Four-stage workflow (Open → In Progress → Pending Approval → Closed)
6. **Mock Data**: Included sample tasks and users for demonstration purposes

## 🚀 Deployment

### Build for Production
\`\`\`bash
npm run build
npm start
\`\`\`

### Deploy to Vercel
1. Push code to GitHub
2. Import repository in Vercel
3. Deploy automatically

### Deploy to Netlify
1. Build the project: \`npm run build\`
2. Deploy the \`.next\` folder
3. Configure redirects if needed

## 📝 Future Enhancements

- [ ] Backend API integration
- [ ] Real-time notifications
- [ ] File attachments for tasks
- [ ] Task comments and discussions
- [ ] Email notifications
- [ ] Advanced analytics and reporting
- [ ] Export tasks to CSV/PDF
- [ ] Dark mode theme
- [ ] Search functionality
- [ ] User profile management

## 🎥 Demo

- **Live Demo**: [Add your deployed link here]
- **Video Demo**: [Add your video recording link here]

## 👨‍💻 Developer Notes

### Code Quality
- Clean, modular component structure
- Reusable components
- Proper prop handling
- ESLint for code consistency

### Performance
- Next.js App Router for optimal performance
- Client-side state management with Zustand
- Lazy loading of components
- Optimized re-renders

### Accessibility
- Semantic HTML
- Keyboard navigation support
- ARIA labels where needed
- Color contrast compliance

## 📄 License

This project is created for the FealtyX assignment.

## 🤝 Contributing

This is an assignment project. For any questions or feedback, please reach out to the project maintainer.

---

**Built with ❤️ using Next.js and React**
