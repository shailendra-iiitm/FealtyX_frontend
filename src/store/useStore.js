import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Version to force cache clear when needed
const STORE_VERSION = '2.0'

const useStore = create(
  persist(
    (set, get) => ({
      // Store version for cache invalidation
      version: STORE_VERSION,
      
      // Hydration tracking
      _hasHydrated: false,
      setHasHydrated: (state) => {
        set({ _hasHydrated: state })
      },
      
      // Authentication
      currentUser: null,
      isAuthenticated: false,
      
      login: (email, password) => {
        const users = get().users
        const user = users.find(u => u.email === email && u.password === password)
        if (user) {
          set({ currentUser: user, isAuthenticated: true })
          return true
        }
        return false
      },
      
      logout: () => {
        set({ currentUser: null, isAuthenticated: false })
      },

      // Users (Mock Data)
      users: [
        {
          id: '1',
          name: 'Rajesh Kumar',
          email: 'rajesh.kumar@fealtyx.com',
          password: 'developer123',
          role: 'developer',
          avatar: 'RK'
        },
        {
          id: '2',
          name: 'Priya Sharma',
          email: 'priya.sharma@fealtyx.com',
          password: 'manager123',
          role: 'manager',
          avatar: 'PS'
        },
        {
          id: '3',
          name: 'Vikram Singh',
          email: 'vikram.singh@fealtyx.com',
          password: 'developer123',
          role: 'developer',
          avatar: 'VS'
        }
      ],

      // Tasks/Bugs
      tasks: [
        {
          id: '1',
          title: 'Fix login button alignment',
          description: 'The login button is not properly aligned on mobile devices',
          priority: 'high',
          status: 'in-progress',
          assignee: '1',
          createdBy: '2',
          createdAt: new Date('2025-10-10').toISOString(),
          dueDate: new Date('2025-10-15').toISOString(),
          tags: ['UI', 'Mobile'],
          timeEntries: [
            { id: '1', userId: '1', duration: 120, date: '2025-10-10', description: 'Initial investigation' },
            { id: '2', userId: '1', duration: 180, date: '2025-10-11', description: 'Implementing fix' }
          ]
        },
        {
          id: '2',
          title: 'Database connection timeout',
          description: 'Users experiencing timeout when connecting to database',
          priority: 'critical',
          status: 'pending-approval',
          assignee: '3',
          createdBy: '2',
          createdAt: new Date('2025-10-08').toISOString(),
          dueDate: new Date('2025-10-12').toISOString(),
          tags: ['Backend', 'Database'],
          timeEntries: [
            { id: '3', userId: '3', duration: 240, date: '2025-10-08', description: 'Debugging connection issues' },
            { id: '4', userId: '3', duration: 300, date: '2025-10-09', description: 'Testing solution' }
          ]
        },
        {
          id: '3',
          title: 'Add dark mode support',
          description: 'Implement dark mode theme across the application',
          priority: 'medium',
          status: 'open',
          assignee: '1',
          createdBy: '2',
          createdAt: new Date('2025-10-09').toISOString(),
          dueDate: new Date('2025-10-20').toISOString(),
          tags: ['Feature', 'UI'],
          timeEntries: []
        },
        {
          id: '4',
          title: 'API response optimization',
          description: 'Optimize API responses to reduce load time',
          priority: 'medium',
          status: 'closed',
          assignee: '3',
          createdBy: '2',
          createdAt: new Date('2025-10-05').toISOString(),
          dueDate: new Date('2025-10-10').toISOString(),
          closedAt: new Date('2025-10-09').toISOString(),
          tags: ['Backend', 'Performance'],
          timeEntries: [
            { id: '5', userId: '3', duration: 360, date: '2025-10-05', description: 'Performance analysis' },
            { id: '6', userId: '3', duration: 420, date: '2025-10-06', description: 'Implementing optimization' }
          ]
        }
      ],

      addTask: (task) => {
        const newTask = {
          ...task,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          timeEntries: []
        }
        set(state => ({ tasks: [...state.tasks, newTask] }))
      },

      updateTask: (id, updates) => {
        set(state => ({
          tasks: state.tasks.map(task =>
            task.id === id ? { ...task, ...updates } : task
          )
        }))
      },

      deleteTask: (id) => {
        set(state => ({
          tasks: state.tasks.filter(task => task.id !== id)
        }))
      },

      // Time tracking
      addTimeEntry: (taskId, entry) => {
        const newEntry = {
          ...entry,
          id: Date.now().toString(),
          date: new Date().toISOString().split('T')[0]
        }
        set(state => ({
          tasks: state.tasks.map(task =>
            task.id === taskId
              ? { ...task, timeEntries: [...task.timeEntries, newEntry] }
              : task
          )
        }))
      },

      // Task status management
      closeTask: (taskId) => {
        get().updateTask(taskId, { status: 'pending-approval' })
      },

      approveTask: (taskId) => {
        get().updateTask(taskId, {
          status: 'closed',
          closedAt: new Date().toISOString()
        })
      },

      reopenTask: (taskId) => {
        const task = get().tasks.find(t => t.id === taskId)
        get().updateTask(taskId, {
          status: task?.status === 'closed' ? 'open' : 'in-progress',
          closedAt: null
        })
      }
    }),
    {
      name: 'fealtyx-storage',
      version: 1,
      // Clear old data if version doesn't match
      migrate: (persistedState, version) => {
        if (persistedState?.version !== STORE_VERSION) {
          // Return undefined to use initial state
          return undefined
        }
        return persistedState
      },
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      }
    }
  )
)

export default useStore
