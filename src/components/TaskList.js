'use client'

import useStore from '@/store/useStore'
import { useState } from 'react'
import TimeTracker from './TimeTracker'

export default function TaskList({ tasks, onEditTask, currentUser }) {
  const { updateTask, deleteTask, closeTask, approveTask, reopenTask, users } = useStore()
  const [selectedTaskForTime, setSelectedTaskForTime] = useState(null)
  
  const isDeveloper = currentUser.role === 'developer'
  const isManager = currentUser.role === 'manager'

  const handleDelete = (taskId) => {
    if (confirm('Are you sure you want to delete this task?')) {
      deleteTask(taskId)
    }
  }

  const handleStatusChange = (task) => {
    if (task.status === 'in-progress' || task.status === 'open') {
      closeTask(task.id)
    }
  }

  const handleApprove = (taskId) => {
    approveTask(taskId)
  }

  const handleReopen = (taskId) => {
    reopenTask(taskId)
  }

  const getPriorityColor = (priority) => {
    const colors = {
      critical: 'bg-red-100 text-red-700 border-red-200',
      high: 'bg-orange-100 text-orange-700 border-orange-200',
      medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      low: 'bg-green-100 text-green-700 border-green-200'
    }
    return colors[priority] || 'bg-gray-100 text-gray-700 border-gray-200'
  }

  const getStatusColor = (status) => {
    const colors = {
      open: 'bg-gray-100 text-gray-700 border-gray-200',
      'in-progress': 'bg-blue-100 text-blue-700 border-blue-200',
      'pending-approval': 'bg-purple-100 text-purple-700 border-purple-200',
      closed: 'bg-green-100 text-green-700 border-green-200'
    }
    return colors[status] || 'bg-gray-100 text-gray-700 border-gray-200'
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getTotalTime = (timeEntries) => {
    const total = timeEntries.reduce((sum, entry) => sum + entry.duration, 0)
    const hours = Math.floor(total / 60)
    const minutes = total % 60
    return `${hours}h ${minutes}m`
  }

  const getUserName = (userId) => {
    const user = users.find(u => u.id === userId)
    return user?.name || 'Unknown'
  }

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-16 text-center animate-fade-in">
        <div className="text-8xl mb-6">📋</div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">No tasks found</h3>
        <p className="text-gray-600 mb-6">Start by creating a new task to track your work</p>
        <div className="inline-flex items-center text-sm text-gray-500">
          <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" style={{ width: '1rem', height: '1rem' }}>
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          Use filters above to adjust your view
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="space-y-4">
        {tasks.map((task, index) => (
          <div 
            key={task.id} 
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 card-hover animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                {/* Task Header */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">{task.title}</h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-3 py-1.5 text-xs font-semibold rounded-full border ${getPriorityColor(task.priority)} uppercase tracking-wide`}>
                        {task.priority}
                      </span>
                      <span className={`px-3 py-1.5 text-xs font-semibold rounded-full border ${getStatusColor(task.status)} uppercase tracking-wide`}>
                        {task.status.replace('-', ' ')}
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-4 leading-relaxed">{task.description}</p>
                
                {/* Task Meta */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span className="font-medium">{getUserName(task.assignee)}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{formatDate(task.createdAt)}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Due: {formatDate(task.dueDate)}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-semibold text-blue-600">{getTotalTime(task.timeEntries)}</span>
                  </div>
                </div>

                {/* Tags */}
                {task.tags && task.tags.length > 0 && (
                  <div className="flex gap-2 mt-4">
                    {task.tags.map((tag, index) => (
                      <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full border border-gray-200">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 ml-6">
                {isDeveloper && task.assignee === currentUser.id && (
                  <>
                    {(task.status === 'open' || task.status === 'in-progress') && (
                      <>
                        <button
                          onClick={() => onEditTask(task)}
                          className="px-4 py-2 text-sm font-medium bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all border border-blue-200 flex items-center gap-2 whitespace-nowrap"
                        >
                          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edit
                        </button>
                        <button
                          onClick={() => setSelectedTaskForTime(task)}
                          className="px-4 py-2 text-sm font-medium bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-all border border-green-200 flex items-center gap-2 whitespace-nowrap"
                        >
                          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Log Time
                        </button>
                        <button
                          onClick={() => handleStatusChange(task)}
                          className="px-4 py-2 text-sm font-medium bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-all border border-purple-200 flex items-center gap-2 whitespace-nowrap"
                        >
                          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Close
                        </button>
                        <button
                          onClick={() => handleDelete(task.id)}
                          className="px-4 py-2 text-sm font-medium bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all border border-red-200 flex items-center gap-2 whitespace-nowrap"
                        >
                          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Delete
                        </button>
                      </>
                    )}
                  </>
                )}

                {isManager && task.status === 'pending-approval' && (
                  <>
                    <button
                      onClick={() => handleApprove(task.id)}
                      className="px-4 py-2 text-sm font-medium bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-all border border-green-200 flex items-center gap-2"
                    >
                      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Approve
                    </button>
                    <button
                      onClick={() => handleReopen(task.id)}
                      className="px-4 py-2 text-sm font-medium bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-all border border-orange-200 flex items-center gap-2"
                    >
                      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      Reopen
                    </button>
                  </>
                )}

                {task.status === 'closed' && (
                  <button
                    onClick={() => handleReopen(task.id)}
                    className="px-4 py-2 text-sm font-medium bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-all border border-orange-200 flex items-center gap-2"
                  >
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Reopen Task
                  </button>
                )}
              </div>
            </div>

            {/* Time Entries */}
            {task.timeEntries.length > 0 && (
              <div className="mt-5 pt-5 border-t border-gray-200">
                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center">
                  <svg className="w-4 h-4 mr-2 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Time Entries
                </h4>
                <div className="space-y-2">
                  {task.timeEntries.map((entry) => (
                    <div key={entry.id} className="flex justify-between items-start text-sm bg-gray-50 p-3 rounded-lg border border-gray-200">
                      <div className="flex-1">
                        <p className="text-gray-700 font-medium">{entry.description}</p>
                        <p className="text-gray-500 text-xs mt-1">{getUserName(entry.userId)}</p>
                      </div>
                      <span className="font-bold text-blue-600 ml-4">{Math.floor(entry.duration / 60)}h {entry.duration % 60}m</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedTaskForTime && (
        <TimeTracker
          task={selectedTaskForTime}
          onClose={() => setSelectedTaskForTime(null)}
          currentUser={currentUser}
        />
      )}
    </>
  )
}
