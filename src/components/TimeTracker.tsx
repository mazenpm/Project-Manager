import React, { useState, useEffect } from 'react'
import { Clock, Play, Pause, Square } from 'lucide-react'

interface TimeTrackerProps {
  projectId: string
  taskId: string
}

interface TimeEntry {
  id: string
  startTime: Date
  endTime?: Date
  duration?: number
  description: string
}

const TimeTracker: React.FC<TimeTrackerProps> = () => {
  const [isRunning, setIsRunning] = useState(false)
  const [currentEntry, setCurrentEntry] = useState<TimeEntry | null>(null)
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([])
  const [elapsedTime, setElapsedTime] = useState(0)
  const [intervalId, setIntervalId] = useState<number | null>(null)

  useEffect(() => {
    if (isRunning) {
      const id = window.setInterval(() => {
        setElapsedTime(prev => prev + 1)
      }, 1000)
      setIntervalId(id)
    } else if (intervalId) {
      window.clearInterval(intervalId)
      setIntervalId(null)
    }

    return () => {
      if (intervalId) {
        window.clearInterval(intervalId)
      }
    }
  }, [isRunning, intervalId])

  const startTimer = () => {
    const newEntry: TimeEntry = {
      id: Date.now().toString(),
      startTime: new Date(),
      description: ''
    }
    setCurrentEntry(newEntry)
    setIsRunning(true)
    setElapsedTime(0)
  }

  const pauseTimer = () => {
    setIsRunning(false)
    if (currentEntry) {
      setCurrentEntry(prev => prev ? { ...prev, endTime: new Date() } : null)
    }
  }

  const stopTimer = () => {
    setIsRunning(false)
    if (currentEntry) {
      const entry = {
        ...currentEntry,
        endTime: new Date(),
        duration: elapsedTime
      }
      setTimeEntries(prev => [...prev, entry])
      setCurrentEntry(null)
      setElapsedTime(0)
    }
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Time Tracker</h3>
        <Clock className="h-5 w-5 text-gray-500" />
      </div>

      <div className="text-center mb-6">
        <div className="text-4xl font-mono font-bold text-gray-900 mb-4">
          {formatTime(elapsedTime)}
        </div>
        <div className="flex justify-center space-x-3">
          {!isRunning ? (
            <button
              onClick={startTimer}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Play className="h-4 w-4 mr-2" />
              Start
            </button>
          ) : (
            <>
              <button
                onClick={pauseTimer}
                className="flex items-center px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                <Pause className="h-4 w-4 mr-2" />
                Pause
              </button>
              <button
                onClick={stopTimer}
                className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <Square className="h-4 w-4 mr-2" />
                Stop
              </button>
            </>
          )}
        </div>
      </div>

      {currentEntry && (
        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">Current Session</h4>
          <p className="text-sm text-blue-700">
            Started at: {currentEntry.startTime.toLocaleTimeString()}
          </p>
        </div>
      )}

      {timeEntries.length > 0 && (
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Time Entries</h4>
          <div className="space-y-2">
            {timeEntries.map((entry) => (
              <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {entry.startTime.toLocaleTimeString()}
                  </p>
                  {entry.endTime && (
                    <p className="text-xs text-gray-500">
                      Duration: {entry.duration ? formatTime(entry.duration) : 'N/A'}
                    </p>
                  )}
                </div>
                <div className="text-sm text-gray-600">
                  {entry.endTime ? entry.endTime.toLocaleTimeString() : 'Running...'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default TimeTracker
