import React, { useMemo } from 'react'
import { useProjectContext } from '../contexts/ProjectContext'

import { Lightbulb, Clock, TrendingUp, AlertTriangle, Target, CalendarDays } from 'lucide-react'

const SmartSuggestions: React.FC = () => {
  const { state } = useProjectContext()
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  const suggestions = useMemo(() => {
    
    // Get overdue tasks
    const overdueTasks = state.tasks.filter(task => 
      task.dueDate && 
      new Date(task.dueDate) < today && 
      task.status !== 'completed'
    )

    // Get upcoming deadlines (next 3 days)
    const upcomingDeadlines = state.tasks.filter(task => {
      if (!task.dueDate || task.status === 'completed') return false
      const dueDate = new Date(task.dueDate)
      const diffTime = dueDate.getTime() - today.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      return diffDays >= 0 && diffDays <= 3
    }).sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())

    // Get high priority tasks
    const highPriorityTasks = state.tasks.filter(task => 
      task.priority === 'high' && task.status !== 'completed'
    )

    // Get tasks with no progress (no subtasks or all subtasks incomplete)
    const stuckTasks = state.tasks.filter(task => 
      task.status !== 'completed' && 
      (task.subtasks.length === 0 || task.subtasks.every(st => !st.completed))
    )

    // Calculate productivity insights
    const completedThisWeek = state.tasks.filter(task => {
      if (task.status !== 'completed' || !task.completedAt) return false
      const completedDate = new Date(task.completedAt)
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
      return completedDate >= weekAgo
    }).length

    const totalTasks = state.tasks.length
    const completedTasks = state.tasks.filter(task => task.status === 'completed').length
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

    // Time estimation insights
    const tasksWithTime = state.tasks.filter(task => task.estimatedTime)
    const totalEstimated = tasksWithTime.reduce((sum, task) => sum + (task.estimatedTime || 0), 0)
    const avgEstimatedTime = tasksWithTime.length > 0 ? Math.round(totalEstimated / tasksWithTime.length) : 0

    return {
      overdueTasks,
      upcomingDeadlines,
      highPriorityTasks,
      stuckTasks,
      completedThisWeek,
      completionRate,
      avgEstimatedTime,
      totalTasks,
      completedTasks
    }
  }, [state.tasks])

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 dark:text-red-400'
      case 'medium': return 'text-yellow-600 dark:text-yellow-400'
      case 'low': return 'text-green-600 dark:text-green-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0) {
      return `${hours}h ${mins > 0 ? `${mins}m` : ''}`.trim()
    }
    return `${mins}m`
  }

  if (suggestions.totalTasks === 0) {
    return (
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-center space-x-2">
          <Lightbulb className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">Getting Started</h3>
        </div>
        <p className="text-sm text-blue-700 dark:text-blue-300 mt-2">
          Welcome! Create your first project and task to get started with project management.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Lightbulb className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">Smart Suggestions</h3>
      </div>

      {/* Productivity Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
            <span className="text-sm font-medium text-green-800 dark:text-green-200">Completion Rate</span>
          </div>
          <p className="text-2xl font-bold text-green-700 dark:text-green-300 mt-1">
            {suggestions.completionRate}%
          </p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-1">
            {suggestions.completedTasks} of {suggestions.totalTasks} tasks completed
          </p>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex items-center space-x-2">
                            <CalendarDays className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-medium text-blue-800 dark:text-blue-200">This Week</span>
          </div>
          <p className="text-2xl font-bold text-blue-700 dark:text-blue-300 mt-1">
            {suggestions.completedThisWeek}
          </p>
          <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
            tasks completed this week
          </p>
        </div>

        <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            <span className="text-sm font-medium text-purple-800 dark:text-purple-200">Avg. Time</span>
          </div>
          <p className="text-2xl font-bold text-purple-700 dark:text-purple-300 mt-1">
            {suggestions.avgEstimatedTime > 0 ? formatTime(suggestions.avgEstimatedTime) : 'N/A'}
          </p>
          <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">
            average estimated time per task
          </p>
        </div>
      </div>

      {/* Actionable Suggestions */}
      <div className="space-y-3">
        {/* Overdue Tasks */}
        {suggestions.overdueTasks.length > 0 && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
              <h4 className="text-sm font-medium text-red-800 dark:text-red-200">
                {suggestions.overdueTasks.length} Overdue Task{suggestions.overdueTasks.length > 1 ? 's' : ''}
              </h4>
            </div>
            <div className="mt-2 space-y-1">
              {suggestions.overdueTasks.slice(0, 3).map(task => (
                <div key={task.id} className="flex items-center justify-between text-sm">
                  <span className="text-red-700 dark:text-red-300">{task.title}</span>
                  <span className={`text-xs px-2 py-1 rounded ${getPriorityColor(task.priority)} bg-red-100 dark:bg-red-900/30`}>
                    {task.priority}
                  </span>
                </div>
              ))}
              {suggestions.overdueTasks.length > 3 && (
                <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                  +{suggestions.overdueTasks.length - 3} more overdue tasks
                </p>
              )}
            </div>
          </div>
        )}

        {/* Upcoming Deadlines */}
        {suggestions.upcomingDeadlines.length > 0 && (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
              <h4 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                Upcoming Deadlines (Next 3 Days)
              </h4>
            </div>
            <div className="mt-2 space-y-1">
              {suggestions.upcomingDeadlines.slice(0, 3).map(task => {
                const dueDate = new Date(task.dueDate!)
                const diffTime = dueDate.getTime() - today.getTime()
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
                const dayText = diffDays === 0 ? 'Today' : diffDays === 1 ? 'Tomorrow' : `In ${diffDays} days`
                
                return (
                  <div key={task.id} className="flex items-center justify-between text-sm">
                    <span className="text-yellow-700 dark:text-yellow-300">{task.title}</span>
                    <span className="text-xs text-yellow-600 dark:text-yellow-400">{dayText}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* High Priority Tasks */}
        {suggestions.highPriorityTasks.length > 0 && (
          <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              <h4 className="text-sm font-medium text-orange-800 dark:text-orange-200">
                High Priority Tasks ({suggestions.highPriorityTasks.length})
              </h4>
            </div>
            <p className="text-sm text-orange-700 dark:text-orange-300 mt-2">
              Focus on these high-priority items to maximize your impact.
            </p>
          </div>
        )}

        {/* Stuck Tasks */}
        {suggestions.stuckTasks.length > 0 && (
          <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <Lightbulb className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              <h4 className="text-sm font-medium text-gray-800 dark:text-gray-200">
                Tasks That Need Attention ({suggestions.stuckTasks.length})
              </h4>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
              These tasks have no progress. Consider breaking them down into smaller subtasks.
            </p>
          </div>
        )}

        {/* Time Management Tips */}
        {suggestions.avgEstimatedTime > 0 && (
          <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <h4 className="text-sm font-medium text-indigo-800 dark:text-indigo-200">
                Time Management Insight
              </h4>
            </div>
            <p className="text-sm text-indigo-700 dark:text-indigo-300 mt-2">
              Your average task takes {formatTime(suggestions.avgEstimatedTime)}. 
              {suggestions.avgEstimatedTime > 240 ? ' Consider breaking down larger tasks into smaller, more manageable pieces.' : ' This is a good task size for focused work sessions.'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SmartSuggestions
