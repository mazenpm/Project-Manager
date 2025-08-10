import React, { useState } from 'react'
import { useProjectContext } from '../contexts/ProjectContext'
import { Clock, AlertCircle, CheckCircle, Plus, X, Move } from 'lucide-react'

interface KanbanBoardProps {
  projectId?: string
  onTaskClick?: (taskId: string) => void
  onAddTask?: () => void
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ projectId, onTaskClick, onAddTask }) => {
  const { state, dispatch } = useProjectContext()
  const [showAddTask, setShowAddTask] = useState<string | null>(null)
  const [newTaskTitle, setNewTaskTitle] = useState('')

  // Filter tasks by project if projectId is provided
  const allTasks = projectId 
    ? state.tasks.filter(task => task.projectId === projectId)
    : state.tasks

  const columns = [
    {
      id: 'todo',
      title: 'To Do',
      icon: Clock,
      color: 'bg-gray-100 text-gray-800',
      tasks: allTasks.filter(task => task.status === 'todo')
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      icon: AlertCircle,
      color: 'bg-blue-100 text-blue-800',
      tasks: allTasks.filter(task => task.status === 'in-progress')
    },
    {
      id: 'completed',
      title: 'Completed',
      icon: CheckCircle,
      color: 'bg-green-100 text-green-800',
      tasks: allTasks.filter(task => task.status === 'completed')
    }
  ]

  const handleStatusChange = (taskId: string, newStatus: 'todo' | 'in-progress' | 'completed') => {
    dispatch({
      type: 'UPDATE_TASK',
      payload: {
        id: taskId,
        updates: { status: newStatus }
      }
    })
  }

  const handleAddTask = (columnId: string) => {
    if (!newTaskTitle.trim()) return

    const newTask = {
      title: newTaskTitle,
      description: '',
      status: columnId as 'todo' | 'in-progress' | 'completed',
      priority: 'medium' as const,
      dueDate: null,
      projectId: projectId || '',
      estimatedTime: null
    }

    dispatch({ type: 'ADD_TASK', payload: newTask })
    setNewTaskTitle('')
    setShowAddTask(null)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getProjectName = (projectId: string) => {
    const project = state.projects.find(p => p.id === projectId)
    return project ? project.name : 'Unknown Project'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Task Board</h2>
        {onAddTask && (
          <button
            onClick={onAddTask}
            className="btn-primary flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {columns.map((column) => {
          const Icon = column.icon
          return (
            <div key={column.id} className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon className="h-5 w-5 text-gray-500" />
                  <h3 className="font-medium text-gray-900">{column.title}</h3>
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
                    {column.tasks.length}
                  </span>
                </div>
                <button
                  onClick={() => setShowAddTask(column.id)}
                  className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <div className="min-h-[200px] p-4 rounded-lg border-2 border-dashed border-gray-200 bg-gray-50">
                {column.tasks.map((task) => (
                  <div
                    key={task.id}
                    className="mb-3 p-3 bg-white rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-all"
                    onClick={() => onTaskClick?.(task.id)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900 text-sm line-clamp-2">
                        {task.title}
                      </h4>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </div>
                    
                    {task.description && (
                      <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                        {task.description}
                      </p>
                    )}

                    {!projectId && task.projectId && (
                      <div className="text-xs text-gray-500 mb-2">
                        📁 {getProjectName(task.projectId)}
                      </div>
                    )}

                    {task.dueDate && (
                      <div className="text-xs text-gray-500 mb-2">
                        📅 {new Date(task.dueDate).toLocaleDateString()}
                      </div>
                    )}

                    {/* Status Change Buttons */}
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <div className="flex space-x-1">
                        {columns.map((col) => (
                          col.id !== column.id && (
                            <button
                              key={col.id}
                              onClick={(e) => {
                                e.stopPropagation()
                                handleStatusChange(task.id, col.id as 'todo' | 'in-progress' | 'completed')
                              }}
                              className="p-1 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors"
                              title={`Move to ${col.title}`}
                            >
                              <Move className="h-3 w-3" />
                            </button>
                          )
                        ))}
                      </div>
                      <span className="text-xs text-gray-400">
                        Click to edit
                      </span>
                    </div>
                  </div>
                ))}
                
                {column.tasks.length === 0 && (
                  <div className="text-center py-8 text-gray-400">
                    <Icon className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No tasks</p>
                  </div>
                )}
              </div>

              {/* Add Task Form */}
              {showAddTask === column.id && (
                <div className="p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-center space-x-2 mb-2">
                    <input
                      type="text"
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      placeholder="Enter task title..."
                      className="flex-1 text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary-500"
                      onKeyPress={(e) => e.key === 'Enter' && handleAddTask(column.id)}
                    />
                    <button
                      onClick={() => handleAddTask(column.id)}
                      className="p-1 text-green-600 hover:bg-green-100 rounded transition-colors"
                    >
                      <CheckCircle className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => {
                        setShowAddTask(null)
                        setNewTaskTitle('')
                      }}
                      className="p-1 text-gray-400 hover:bg-gray-100 rounded transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default KanbanBoard
