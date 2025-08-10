import React, { useState } from 'react'
import { useProjectContext } from '../contexts/ProjectContext'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns'

interface CalendarProps {
  onDateClick?: (date: Date) => void
  onTaskClick?: (taskId: string) => void
}

const Calendar: React.FC<CalendarProps> = ({ onDateClick, onTaskClick }) => {
  const { state } = useProjectContext()
  const [currentDate, setCurrentDate] = useState(new Date())

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

  // Get tasks for a specific date
  const getTasksForDate = (date: Date) => {
    return state.tasks.filter(task => {
      if (!task.dueDate) return false
      return isSameDay(new Date(task.dueDate), date)
    })
  }

  // Get projects starting on a specific date
  const getProjectsForDate = (date: Date) => {
    return state.projects.filter(project => {
      return isSameDay(new Date(project.startDate), date)
    })
  }

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1))
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1))

  const handleDateClick = (date: Date) => {
    onDateClick?.(date)
  }

  const handleTaskClick = (taskId: string) => {
    onTaskClick?.(taskId)
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Calendar</h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={prevMonth}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-lg font-medium text-gray-900">
            {format(currentDate, 'MMMM yyyy')}
          </span>
          <button
            onClick={nextMonth}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
        {/* Day headers */}
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="bg-gray-50 p-2 text-center text-sm font-medium text-gray-700">
            {day}
          </div>
        ))}

        {/* Calendar days */}
        {days.map((day, index) => {
          const tasks = getTasksForDate(day)
          const projects = getProjectsForDate(day)
          const isCurrentMonth = isSameMonth(day, currentDate)
          const isToday = isSameDay(day, new Date())

          return (
            <div
              key={index}
              className={`min-h-[100px] bg-white p-2 cursor-pointer hover:bg-gray-50 transition-colors ${
                !isCurrentMonth ? 'text-gray-300' : ''
              } ${isToday ? 'bg-blue-50 border-2 border-blue-200' : ''}`}
              onClick={() => handleDateClick(day)}
            >
              <div className="text-sm font-medium text-gray-900 mb-2">
                {format(day, 'd')}
              </div>
              
              {/* Tasks */}
              {tasks.slice(0, 2).map(task => (
                <div
                  key={task.id}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleTaskClick(task.id)
                  }}
                  className={`text-xs p-1 mb-1 rounded cursor-pointer ${
                    task.priority === 'high' ? 'bg-red-100 text-red-800' :
                    task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}
                >
                  {task.title}
                </div>
              ))}
              
              {/* Projects */}
              {projects.slice(0, 1).map(project => (
                <div
                  key={project.id}
                  className="text-xs p-1 mb-1 rounded bg-blue-100 text-blue-800"
                >
                  🚀 {project.name}
                </div>
              ))}
              
              {/* More indicators */}
              {tasks.length > 2 && (
                <div className="text-xs text-gray-500 text-center">
                  +{tasks.length - 2} more
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-center space-x-4 text-xs">
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-red-100 rounded"></div>
          <span>High Priority</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-yellow-100 rounded"></div>
          <span>Medium Priority</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-green-100 rounded"></div>
          <span>Low Priority</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-blue-100 rounded"></div>
          <span>Project Start</span>
        </div>
      </div>
    </div>
  )
}

export default Calendar
