import React, { useState } from 'react'
import { useProjectContext } from '../contexts/ProjectContext'
import { Subtask } from '../contexts/ProjectContext'
import { Plus, Edit2, Trash2, Check, X } from 'lucide-react'

interface SubtaskManagerProps {
  taskId: string
  subtasks: Subtask[]
}

const SubtaskManager: React.FC<SubtaskManagerProps> = ({ taskId, subtasks }) => {
  const { dispatch } = useProjectContext()
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('')
  const [editingTitle, setEditingTitle] = useState('')

  const handleAddSubtask = () => {
    if (newSubtaskTitle.trim()) {
      dispatch({
        type: 'ADD_SUBTASK',
        payload: {
          taskId,
          subtask: {
            title: newSubtaskTitle.trim(),
            completed: false
          }
        }
      })
      setNewSubtaskTitle('')
      setIsAdding(false)
    }
  }

  const handleUpdateSubtask = (subtaskId: string) => {
    if (editingTitle.trim()) {
      dispatch({
        type: 'UPDATE_SUBTASK',
        payload: {
          taskId,
          subtaskId,
          updates: { title: editingTitle.trim() }
        }
      })
      setEditingTitle('')
      setEditingId(null)
    }
  }

  const handleToggleSubtask = (subtaskId: string, completed: boolean) => {
    dispatch({
      type: 'UPDATE_SUBTASK',
      payload: {
        taskId,
        subtaskId,
        updates: { 
          completed,
          completedAt: completed ? new Date().toISOString() : undefined
        }
      }
    })
  }

  const handleDeleteSubtask = (subtaskId: string) => {
    dispatch({
      type: 'DELETE_SUBTASK',
      payload: { taskId, subtaskId }
    })
  }

  const startEditing = (subtask: Subtask) => {
    setEditingId(subtask.id)
    setEditingTitle(subtask.title)
  }

  const cancelEditing = () => {
    setEditingId(null)
    setEditingTitle('')
  }

  const completedCount = subtasks.filter(st => st.completed).length
  const totalCount = subtasks.length

  return (
    <div className="space-y-3">
      {/* Subtasks Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Subtasks</h4>
          {totalCount > 0 && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {completedCount}/{totalCount} completed
            </span>
          )}
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
        >
          <Plus className="h-3 w-3 mr-1" />
          Add Subtask
        </button>
      </div>

      {/* Add New Subtask */}
      {isAdding && (
        <div className="flex items-center space-x-2 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <input
            type="text"
            value={newSubtaskTitle}
            onChange={(e) => setNewSubtaskTitle(e.target.value)}
            placeholder="Enter subtask title..."
            className="flex-1 text-sm border-0 bg-transparent focus:ring-0 focus:outline-none text-gray-700 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400"
            onKeyPress={(e) => e.key === 'Enter' && handleAddSubtask()}
            autoFocus
          />
          <button
            onClick={handleAddSubtask}
            className="p-1 text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 transition-colors"
          >
            <Check className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              setIsAdding(false)
              setNewSubtaskTitle('')
            }}
            className="p-1 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Subtasks List */}
      {subtasks.length > 0 && (
        <div className="space-y-2">
          {subtasks.map((subtask) => (
            <div
              key={subtask.id}
              className={`flex items-center space-x-2 p-2 rounded-lg transition-colors ${
                subtask.completed
                  ? 'bg-green-50 dark:bg-green-900/20'
                  : 'bg-gray-50 dark:bg-gray-800'
              }`}
            >
              {/* Checkbox */}
              <button
                onClick={() => handleToggleSubtask(subtask.id, !subtask.completed)}
                className={`flex-shrink-0 w-4 h-4 rounded border-2 transition-colors ${
                  subtask.completed
                    ? 'bg-green-500 border-green-500 text-white'
                    : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                }`}
              >
                {subtask.completed && <Check className="h-3 w-3" />}
              </button>

              {/* Title */}
              {editingId === subtask.id ? (
                <input
                  type="text"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  className="flex-1 text-sm border-0 bg-transparent focus:ring-0 focus:outline-none text-gray-700 dark:text-gray-300"
                  onKeyPress={(e) => e.key === 'Enter' && handleUpdateSubtask(subtask.id)}
                  autoFocus
                />
              ) : (
                <span
                  className={`flex-1 text-sm transition-colors ${
                    subtask.completed
                      ? 'text-gray-500 dark:text-gray-400 line-through'
                      : 'text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {subtask.title}
                </span>
              )}

              {/* Actions */}
              <div className="flex items-center space-x-1">
                {editingId === subtask.id ? (
                  <>
                    <button
                      onClick={() => handleUpdateSubtask(subtask.id)}
                      className="p-1 text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 transition-colors"
                    >
                      <Check className="h-3 w-3" />
                    </button>
                    <button
                      onClick={cancelEditing}
                      className="p-1 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEditing(subtask)}
                      className="p-1 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
                    >
                      <Edit2 className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => handleDeleteSubtask(subtask.id)}
                      className="p-1 text-red-400 hover:text-red-600 dark:text-red-500 dark:hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {subtasks.length === 0 && !isAdding && (
        <div className="text-center py-4 text-gray-500 dark:text-gray-400">
          <p className="text-sm">No subtasks yet. Add one to break down this task!</p>
        </div>
      )}
    </div>
  )
}

export default SubtaskManager
