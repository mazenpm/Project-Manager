import React, { createContext, useContext, useReducer, useEffect } from 'react'

export interface Task {
  id: string
  title: string
  description: string
  status: 'todo' | 'in-progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
  projectId: string
  dueDate: string | null
  estimatedTime: number | null // in minutes
  subtasks: Subtask[]
  createdAt: string
  completedAt?: string
}

export interface Subtask {
  id: string
  title: string
  completed: boolean
  createdAt: string
  completedAt?: string
}

export interface Project {
  id: string
  name: string
  description: string
  status: 'active' | 'on-hold' | 'completed'
  priority: 'low' | 'medium' | 'high'
  startDate: string
  dueDate: string | null
  tags: string[]
  teamMembers: string[]
  progress: number
  createdAt: string
  completedAt?: string
}

interface ProjectState {
  projects: Project[]
  tasks: Task[]
  lastSync: string | null
}

type ProjectAction =
  | { type: 'ADD_PROJECT'; payload: Omit<Project, 'id' | 'createdAt'> }
  | { type: 'UPDATE_PROJECT'; payload: { id: string; updates: Partial<Project> } }
  | { type: 'DELETE_PROJECT'; payload: string }
  | { type: 'ADD_TASK'; payload: Omit<Task, 'id' | 'createdAt' | 'subtasks'> }
  | { type: 'UPDATE_TASK'; payload: { id: string; updates: Partial<Task> } }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'ADD_SUBTASK'; payload: { taskId: string; subtask: Omit<Subtask, 'id' | 'createdAt'> } }
  | { type: 'UPDATE_SUBTASK'; payload: { taskId: string; subtaskId: string; updates: Partial<Subtask> } }
  | { type: 'DELETE_SUBTASK'; payload: { taskId: string; subtaskId: string } }
  | { type: 'LOAD_FROM_STORAGE'; payload: { projects: Project[]; tasks: Task[]; lastSync?: string | null } }

const initialState: ProjectState = {
  projects: [],
  tasks: [],
  lastSync: null
}

// Load data from localStorage on app start
const loadFromStorage = (): ProjectState => {
  try {
    const storedProjects = localStorage.getItem('personal-project-manager-projects')
    const storedTasks = localStorage.getItem('personal-project-manager-tasks')
    
    return {
      projects: storedProjects ? JSON.parse(storedProjects) : [],
      tasks: storedTasks ? JSON.parse(storedTasks) : [],
      lastSync: null
    }
  } catch (error) {
    console.error('Error loading from localStorage:', error)
    return { projects: [], tasks: [], lastSync: null }
  }
}

// Save data to localStorage
const saveToStorage = (state: ProjectState) => {
  try {
    localStorage.setItem('personal-project-manager-projects', JSON.stringify(state.projects))
    localStorage.setItem('personal-project-manager-tasks', JSON.stringify(state.tasks))
  } catch (error) {
    console.error('Error saving to localStorage:', error)
  }
}

const projectReducer = (state: ProjectState, action: ProjectAction): ProjectState => {
  let newState: ProjectState

  switch (action.type) {
    case 'ADD_PROJECT':
      const newProject: Project = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
      }
      newState = { ...state, projects: [...state.projects, newProject] }
      break

    case 'UPDATE_PROJECT':
      newState = {
        ...state,
        projects: state.projects.map(project =>
          project.id === action.payload.id
            ? { ...project, ...action.payload.updates }
            : project
        )
      }
      break

    case 'DELETE_PROJECT':
      newState = {
        ...state,
        projects: state.projects.filter(project => project.id !== action.payload),
        tasks: state.tasks.filter(task => task.projectId !== action.payload)
      }
      break

    case 'ADD_TASK':
      const newTask: Task = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        subtasks: []
      }
      newState = { ...state, tasks: [...state.tasks, newTask] }
      break

    case 'UPDATE_TASK':
      newState = {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, ...action.payload.updates }
            : task
        )
      }
      break

    case 'DELETE_TASK':
      newState = {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      }
      break

    case 'ADD_SUBTASK':
      const subtask: Subtask = {
        ...action.payload.subtask,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
      }
      newState = {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.taskId
            ? { ...task, subtasks: [...task.subtasks, subtask] }
            : task
        )
      }
      break

    case 'UPDATE_SUBTASK':
      newState = {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.taskId
            ? {
                ...task,
                subtasks: task.subtasks.map(subtask =>
                  subtask.id === action.payload.subtaskId
                    ? { ...subtask, ...action.payload.updates }
                    : subtask
                )
              }
            : task
        )
      }
      break

    case 'DELETE_SUBTASK':
      newState = {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.taskId
            ? {
                ...task,
                subtasks: task.subtasks.filter(subtask => subtask.id !== action.payload.subtaskId)
              }
            : task
        )
      }
      break

    case 'LOAD_FROM_STORAGE':
      newState = {
        ...action.payload,
        lastSync: action.payload.lastSync || new Date().toISOString()
      }
      break

    default:
      return state
  }

  // Save to localStorage after every state change
  saveToStorage(newState)
  return newState
}

const ProjectContext = createContext<{
  state: ProjectState
  dispatch: React.Dispatch<ProjectAction>
} | null>(null)

export const useProjectContext = () => {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProjectContext must be used within a ProjectProvider')
  }
  
  // Helper methods for analytics
  const getOverdueTasks = () => {
    return context.state.tasks.filter(task => {
      if (!task.dueDate || task.status === 'completed') return false
      return new Date(task.dueDate) < new Date()
    })
  }

  const getUpcomingDeadlines = () => {
    return context.state.tasks.filter(task => {
      if (!task.dueDate || task.status === 'completed') return false
      const dueDate = new Date(task.dueDate)
      const today = new Date()
      const diffTime = dueDate.getTime() - today.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      return diffDays <= 7 && diffDays > 0
    })
  }

  // Helper methods for project management
  const getProjectById = (id: string) => {
    return context.state.projects.find(project => project.id === id)
  }

  const getTasksByProjectId = (projectId: string) => {
    return context.state.tasks.filter(task => task.projectId === projectId)
  }

  const getTasksByStatus = (status: string) => {
    return context.state.tasks.filter(task => task.status === status)
  }

  const exportData = () => {
    const data = {
      projects: context.state.projects,
      tasks: context.state.tasks,
      exportDate: new Date().toISOString()
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `personal-project-manager-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const importData = (data: string | { projects: Project[]; tasks: Task[] }) => {
    try {
      let parsedData: { projects: Project[]; tasks: Task[] }
      
      if (typeof data === 'string') {
        parsedData = JSON.parse(data)
      } else {
        parsedData = data
      }
      
      // Validate the data structure
      if (!parsedData.projects || !parsedData.tasks || 
          !Array.isArray(parsedData.projects) || !Array.isArray(parsedData.tasks)) {
        throw new Error('Invalid data format')
      }
      
      context.dispatch({ type: 'LOAD_FROM_STORAGE', payload: parsedData })
      return true
    } catch (error) {
      console.error('Import failed:', error)
      return false
    }
  }

  return {
    ...context,
    getOverdueTasks,
    getUpcomingDeadlines,
    getProjectById,
    getTasksByProjectId,
    getTasksByStatus,
    exportData,
    importData
  }
}

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(projectReducer, initialState, loadFromStorage)

  // Load data from localStorage on mount
  useEffect(() => {
    const storedData = loadFromStorage()
    if (storedData.projects.length > 0 || storedData.tasks.length > 0) {
      dispatch({ type: 'LOAD_FROM_STORAGE', payload: storedData })
    }
  }, [])

  return (
    <ProjectContext.Provider value={{ state, dispatch }}>
      {children}
    </ProjectContext.Provider>
  )
}
