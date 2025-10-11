'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function AnalyticsChart({ tasks }) {
  // Generate data for the last 7 days
  const getLast7Days = () => {
    const days = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      days.push(date.toISOString().split('T')[0])
    }
    return days
  }

  const generateChartData = () => {
    const days = getLast7Days()
    
    return days.map(day => {
      // Count tasks worked on this day (based on time entries)
      const tasksWorkedOn = tasks.filter(task => 
        task.timeEntries.some(entry => entry.date === day)
      ).length

      // Count tasks created on this day
      const tasksCreated = tasks.filter(task => 
        task.createdAt.split('T')[0] === day
      ).length

      // Count tasks closed on this day
      const tasksClosed = tasks.filter(task => 
        task.closedAt && task.closedAt.split('T')[0] === day
      ).length

      return {
        date: new Date(day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        'Tasks Worked On': tasksWorkedOn,
        'Tasks Created': tasksCreated,
        'Tasks Closed': tasksClosed
      }
    })
  }

  const data = generateChartData()

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-4 rounded-2xl shadow-2xl border-0">
          <p className="font-bold text-gray-900 mb-3 text-base">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm font-semibold mb-1" style={{ color: entry.color }}>
              {entry.name}: <span className="font-bold text-lg">{entry.value}</span>
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="glass-card rounded-3xl shadow-xl border-0 p-8 card-hover animate-slide-up">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold gradient-text flex items-center">
            <svg className="w-7 h-7 mr-3 text-purple-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1.75rem', height: '1.75rem' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Task Activity Trend
          </h2>
          <p className="text-sm text-gray-700 mt-2 font-medium">Performance metrics over the last 7 days</p>
        </div>
        <div className="flex items-center space-x-5 text-sm">
          <div className="flex items-center bg-blue-50 px-3 py-2 rounded-xl">
            <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mr-2 shadow-sm"></div>
            <span className="text-gray-700 font-semibold">Worked On</span>
          </div>
          <div className="flex items-center bg-green-50 px-3 py-2 rounded-xl">
            <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-green-600 rounded-full mr-2 shadow-sm"></div>
            <span className="text-gray-700 font-semibold">Created</span>
          </div>
          <div className="flex items-center bg-orange-50 px-3 py-2 rounded-xl">
            <div className="w-3 h-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mr-2 shadow-sm"></div>
            <span className="text-gray-700 font-semibold">Closed</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="colorWorked" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
            <linearGradient id="colorCreated" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
            <linearGradient id="colorClosed" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
          <XAxis 
            dataKey="date" 
            stroke="#6b7280"
            style={{ fontSize: '0.875rem', fontWeight: '600' }}
          />
          <YAxis 
            stroke="#6b7280"
            style={{ fontSize: '0.875rem', fontWeight: '600' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            wrapperStyle={{ fontSize: '0.875rem', paddingTop: '20px', fontWeight: '600' }}
            iconType="circle"
          />
          <Line 
            type="monotone" 
            dataKey="Tasks Worked On" 
            stroke="url(#colorWorked)"
            strokeWidth={4}
            activeDot={{ r: 8, strokeWidth: 2, stroke: '#fff', fill: '#3b82f6' }}
            dot={{ fill: '#3b82f6', r: 5, strokeWidth: 2, stroke: '#fff' }}
          />
          <Line 
            type="monotone" 
            dataKey="Tasks Created" 
            stroke="url(#colorCreated)"
            strokeWidth={4}
            activeDot={{ r: 8, strokeWidth: 2, stroke: '#fff', fill: '#10b981' }}
            dot={{ fill: '#10b981', r: 5, strokeWidth: 2, stroke: '#fff' }}
          />
          <Line 
            type="monotone" 
            dataKey="Tasks Closed" 
            stroke="url(#colorClosed)"
            strokeWidth={4}
            activeDot={{ r: 8, strokeWidth: 2, stroke: '#fff', fill: '#f59e0b' }}
            dot={{ fill: '#f59e0b', r: 5, strokeWidth: 2, stroke: '#fff' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
