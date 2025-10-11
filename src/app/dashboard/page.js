'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import useStore from '@/store/useStore'
import Header from '@/components/Header'
import TaskList from '@/components/TaskList'
import TaskModal from '@/components/TaskModal'
import TimeTracker from '@/components/TimeTracker'
import AnalyticsChart from '@/components/AnalyticsChart'

export default function DashboardPage() {
  const router = useRouter()
  const { currentUser, isAuthenticated, tasks, users, _hasHydrated } = useStore()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')
  const [sortBy, setSortBy] = useState('createdAt')

  useEffect(() => {
    // Only redirect after store has hydrated
    if (_hasHydrated && !isAuthenticated) {
      router.push('/login')
    }
  }, [_hasHydrated, isAuthenticated, router])

  // Show loading state while hydrating
  if (!_hasHydrated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated || !currentUser) {
    return null
  }

  const isDeveloper = currentUser.role === 'developer'
  const isManager = currentUser.role === 'manager'

  // Filter tasks based on role
  let filteredTasks = tasks
  if (isDeveloper) {
    filteredTasks = tasks.filter(task => task.assignee === currentUser.id)
  }

  // Apply filters
  if (filterStatus !== 'all') {
    filteredTasks = filteredTasks.filter(task => task.status === filterStatus)
  }
  if (filterPriority !== 'all') {
    filteredTasks = filteredTasks.filter(task => task.priority === filterPriority)
  }

  // Sort tasks
  filteredTasks.sort((a, b) => {
    if (sortBy === 'priority') {
      const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 }
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    } else if (sortBy === 'dueDate') {
      return new Date(a.dueDate) - new Date(b.dueDate)
    } else {
      return new Date(b.createdAt) - new Date(a.createdAt)
    }
  })

  const handleCreateTask = () => {
    setEditingTask(null)
    setIsModalOpen(true)
  }

  const handleEditTask = (task) => {
    setEditingTask(task)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingTask(null)
  }

  // Statistics
  const stats = {
    total: tasks.length,
    open: tasks.filter(t => t.status === 'open').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    pendingApproval: tasks.filter(t => t.status === 'pending-approval').length,
    closed: tasks.filter(t => t.status === 'closed').length,
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-8 animate-fade-in">
        {/* Welcome Section with Premium Design */}
        <div className="mb-10">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-5xl font-bold mb-3">
                <span className="gradient-text">Welcome back, {currentUser.name.split(' ')[0]}!</span>
              </h1>
              <p className="text-gray-600 text-lg font-medium">
                {isDeveloper ? 'Manage your tasks and track your time efficiently' : 'Monitor and manage all team tasks'}
              </p>
            </div>
            <div className="glass-card rounded-2xl px-6 py-4">
              <div className="text-sm text-gray-500 mb-1">Current Role</div>
              <div className="text-xl font-bold gradient-text capitalize">{currentUser.role}</div>
            </div>
          </div>
        </div>

        {/* Statistics with Premium Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
          <StatCard title="Total Tasks" value={stats.total} color="from-blue-500 to-blue-600" icon="📊" />
          <StatCard title="Open" value={stats.open} color="from-gray-500 to-gray-600" icon="📝" />
          <StatCard title="In Progress" value={stats.inProgress} color="from-yellow-500 to-orange-500" icon="⚡" />
          <StatCard title="Pending Approval" value={stats.pendingApproval} color="from-purple-500 to-purple-600" icon="⏳" />
          <StatCard title="Closed" value={stats.closed} color="from-green-500 to-green-600" icon="✅" />
        </div>

        {/* Analytics Chart */}
        <div className="mb-10">
          <AnalyticsChart tasks={tasks} />
        </div>

        {/* Filters and Actions with Premium Design */}
        <div className="glass-card rounded-2xl shadow-lg border-0 p-6 mb-8 animate-slide-down">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-wrap gap-3">
              <div className="relative">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="input-field pr-10 appearance-none cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="open">Open</option>
                  <option value="in-progress">In Progress</option>
                  <option value="pending-approval">Pending Approval</option>
                  <option value="closed">Closed</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className="relative">
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="input-field pr-10 appearance-none cursor-pointer"
                >
                  <option value="all">All Priority</option>
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input-field pr-10 appearance-none cursor-pointer"
                >
                  <option value="createdAt">Sort by Date</option>
                  <option value="priority">Sort by Priority</option>
                  <option value="dueDate">Sort by Due Date</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <button
              onClick={handleCreateTask}
              className="btn-primary flex items-center space-x-2 shadow-md hover:shadow-lg whitespace-nowrap"
            >
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1.25rem', height: '1.25rem' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Create Task</span>
            </button>
          </div>
        </div>

        {/* Task List */}
        <TaskList
          tasks={filteredTasks}
          onEditTask={handleEditTask}
          currentUser={currentUser}
        />

        {/* Modals */}
        {isModalOpen && (
          <TaskModal
            task={editingTask}
            onClose={handleCloseModal}
            currentUser={currentUser}
          />
        )}
      </main>
    </div>
  )
}

function StatCard({ title, value, color, icon }) {
  return (
    <div className="glass-card rounded-2xl shadow-lg border-0 p-6 card-hover animate-scale-in text-center">
      <div className="text-4xl font-bold text-gray-900 mb-2">{value}</div>
      <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">{title}</h3>
    </div>
  )
}
