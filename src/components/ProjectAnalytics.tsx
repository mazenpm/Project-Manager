import React from 'react'
import { useProjectContext } from '../contexts/ProjectContext'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const ProjectAnalytics: React.FC = () => {
  const { state, getOverdueTasks, getUpcomingDeadlines } = useProjectContext()
  const { projects, tasks } = state

  // Filter out undefined projects and calculate statistics
  const activeProjects = projects.filter((p): p is NonNullable<typeof p> => p && p.status === 'active').length
  const completedProjects = projects.filter((p): p is NonNullable<typeof p> => p && p.status === 'completed').length
  const onHoldProjects = projects.filter((p): p is NonNullable<typeof p> => p && p.status === 'on-hold').length

  const overdueTasks = getOverdueTasks()
  const upcomingDeadlines = getUpcomingDeadlines()

  const projectData = [
    { name: 'Active', value: activeProjects, color: '#3B82F6' },
    { name: 'Completed', value: completedProjects, color: '#10B981' },
    { name: 'On Hold', value: onHoldProjects, color: '#F59E0B' }
  ]

  const taskData = [
    { name: 'Overdue', value: overdueTasks.length, color: '#EF4444' },
    { name: 'Upcoming', value: upcomingDeadlines.length, color: '#8B5CF6' }
  ]

  const totalProjects = projects.length
  const totalTasks = tasks.length
  const completionRate = totalProjects > 0 ? Math.round((completedProjects / totalProjects) * 100) : 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Total Projects</h3>
          <p className="text-2xl font-bold text-gray-900">{totalProjects}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Total Tasks</h3>
          <p className="text-2xl font-bold text-gray-900">{totalTasks}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Completion Rate</h3>
          <p className="text-2xl font-bold text-gray-900">{completionRate}%</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Overdue Tasks</h3>
          <p className="text-2xl font-bold text-red-600">{overdueTasks.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={projectData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {projectData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Task Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={taskData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default ProjectAnalytics
